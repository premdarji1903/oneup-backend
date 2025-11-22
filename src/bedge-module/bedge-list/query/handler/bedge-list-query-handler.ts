import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { BedgeListQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { BedgeListTypes } from '../../types';

@QueryHandler(BedgeListQueryImpl)
export class BedgeListQueryHandler
  implements IQueryHandler<BedgeListQueryImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(query: BedgeListQueryImpl): Promise<any> {
    try {
      if (!query?.payload?.page) {
        query.payload.page = 1;
      }

      if (!query?.payload?.perPage) {
        query.payload.perPage = 100;
      }
      const { page, perPage } = query?.payload;
      const offset = (Number(page) - 1) * Number(perPage);
      const finalResponse: BedgeListTypes = await this.getFilteredData({
        search: query?.payload?.search,
        perPage,
        offset,
      });
      return {
        data: finalResponse,
        errors: [],
        status: HttpStatus.OK,
        message: 'Bedge Data Fetched successfully',
      };
    } catch (err) {
      return {
        data: undefined,
        status: HttpStatus.CONFLICT,
        errors: [err?.message],
        message: `Server Error`,
      };
    }
  }
  async getFilteredData(query: any): Promise<BedgeListTypes> {
    try {
      let finalResponse;
      const BedgeFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.BEDGE,
      });
      const BedgeCollection = await BedgeFb?.collection();
      const baseQuery = BedgeCollection.where('isDeleted', '==', false).orderBy(
        'createdAt',
        'desc',
      );

      // If search is empty, use offset + limit directly
      if (!query?.search) {
        const getUserDetails = await baseQuery
          .offset(Number(query?.offset))
          .limit(Number(query?.perPage))
          .get();

        const countSnapshot = await baseQuery.count().get();
        const totalCount = countSnapshot?.data().count ?? 0;

        finalResponse = getUserDetails.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            bedgeName: data?.bedgeName,
            image: data?.image,
          };
        });

        return {
          BedgeDetails: finalResponse,
          count: totalCount,
        };
      }

      // 🔍 If search exists, fetch more and filter in memory
      const searchSnapshot = await baseQuery.limit(1000).get(); // Adjust limit as needed

      const allMatchedUsers = searchSnapshot.docs
        .map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            bedgeName: data?.bedgeName,
            image: data?.image,
          };
        })
        .filter((Bedge) =>
          Bedge?.name?.toLowerCase().includes(query?.search?.toLowerCase()),
        );
      const totalCount = allMatchedUsers?.length;
      // Apply offset + pagination in memory
      finalResponse = allMatchedUsers
        .slice(
          Number(query?.offset),
          Number(query?.offset) + Number(query?.perPage),
        )
        .map((Bedge) => ({
          id: Bedge.id,
          bedgeName: Bedge?.bedgeName,
          image: Bedge?.image,
        }));

      return {
        BedgeDetails: finalResponse,
        count: totalCount,
      };
    } catch (err) {
      Logger.error('Error occured inside the filtred function', err?.message);
    }
  }
}
