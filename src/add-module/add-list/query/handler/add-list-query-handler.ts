import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { AddListQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { AddListTypes } from '../../types';

@QueryHandler(AddListQueryImpl)
export class AddListQueryHandler implements IQueryHandler<AddListQueryImpl> {
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(query: AddListQueryImpl): Promise<any> {
    try {
      if (!query?.payload?.page) {
        query.payload.page = 1;
      }

      if (!query?.payload?.perPage) {
        query.payload.perPage = 100;
      }
      const { page, perPage } = query?.payload;
      const offset = (Number(page) - 1) * Number(perPage);
      const finalResponse: AddListTypes = await this.getFilteredData({
        search: query?.payload?.search,
        perPage,
        offset,
      });
      return {
        data: finalResponse,
        errors: [],
        status: HttpStatus.OK,
        message: 'Add Data Fetched successfully',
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
  async getFilteredData(query: any): Promise<AddListTypes> {
    try {
      let finalResponse;
      const AddFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.AD,
      });
      const AddCollection = await AddFb?.collection();
      const baseQuery = AddCollection.orderBy('createdAt', 'desc');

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
            adName: data?.adName,
            adDescription: data?.adDescription,
            isActive: data?.isActive,
            image: data?.image,
          };
        });

        return {
          AddDetails: finalResponse,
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
            AddName: data?.AddName,
            image: data?.image,
          };
        })
        .filter((Add) =>
          Add?.name?.toLowerCase().includes(query?.search?.toLowerCase()),
        );
      const totalCount = allMatchedUsers?.length;
      // Apply offset + pagination in memory
      finalResponse = allMatchedUsers
        .slice(
          Number(query?.offset),
          Number(query?.offset) + Number(query?.perPage),
        )
        .map((Add) => ({
          id: Add.id,
          adName: Add?.adName,
          adDescription: Add?.adDescription,
          isActive: Add?.isActive,
          image: Add?.image,
        }));

      return {
        AddDetails: finalResponse,
        count: totalCount,
      };
    } catch (err) {
      Logger.error('Error occured inside the filtred function', err?.message);
    }
  }
}
