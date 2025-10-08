import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { EventListQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { EventListTypes } from '../../types';

@QueryHandler(EventListQueryImpl)
export class EventListQueryHandler
  implements IQueryHandler<EventListQueryImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(query: EventListQueryImpl): Promise<any> {
    try {
      if (!query?.payload?.page) {
        query.payload.page = 1;
      }

      if (!query?.payload?.perPage) {
        query.payload.perPage = 100;
      }
      const { page, perPage } = query?.payload;
      const offset = (Number(page) - 1) * Number(perPage);
      const finalResponse: EventListTypes = await this.getFilteredData({
        search: query?.payload?.search,
        perPage,
        offset,
      });
      return {
        data: finalResponse,
        errors: [],
        status: HttpStatus.OK,
        message: 'Event Data Fetched successfully',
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
  async getFilteredData(query: any): Promise<EventListTypes> {
    try {
      let finalResponse;
      const EventFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT,
      });
      const EventCollection = await EventFb?.collection();
      const baseQuery = EventCollection.where('isDeleted', '==', false).orderBy(
        'createdAt',
        'desc',
      );

      // If search is empty, use offset + limit directly
      if (!query?.search) {
        const getEventDetails = await baseQuery
          .offset(Number(query?.offset))
          .limit(Number(query?.perPage))
          .get();

        const countSnapshot = await baseQuery.count().get();
        const totalCount = countSnapshot?.data().count ?? 0;

        finalResponse = getEventDetails.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data?.name,
            startDate: data?.startDate ?? '',
            endDate: data?.endDate ?? '',
            description: data?.description,
            registrationStartDate: data?.registrationStartDate ?? '',
            registrationEndDate: data?.registrationEndDate ?? '',
            isShowName: data?.isShowName ?? false,
            isShowDescription: data?.isShowDescription ?? false,
            isShowStartDate: data?.isShowStartDate ?? false,
            isShowEndDate: data?.isShowEndDate ?? false,
            isShowRegistrationStartDate:
              data?.isShowRegistrationStartDate ?? false,
            isShowRegistrationEndDate: data?.isShowRegistrationEndDate ?? false,
          };
        });

        return {
          EventDetails: finalResponse,
          count: totalCount,
        };
      }

      // 🔍 If search exists, fetch more and filter in memory
      const searchSnapshot = await baseQuery.limit(1000).get(); // Adjust limit as needed

      const allMatchedEvents = searchSnapshot.docs
        .map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data?.name,
            startDate: data?.startDate ?? '',
            endDate: data?.endDate ?? '',
            description: data?.description,
            registrationStartDate: data?.registrationStartDate ?? '',
            registrationEndDate: data?.registrationEndDate ?? '',
            isShowName: data?.isShowName ?? false,
            isShowDescription: data?.isShowDescription ?? false,
            isShowStartDate: data?.isShowStartDate ?? false,
            isShowEndDate: data?.isShowEndDate ?? false,
            isShowRegistrationStartDate:
              data?.isShowRegistrationStartDate ?? false,
            isShowRegistrationEndDate: data?.isShowRegistrationEndDate ?? false,
          };
        })
        .filter((Event) =>
          Event?.name?.toLowerCase().includes(query?.search?.toLowerCase()),
        );
      const totalCount = allMatchedEvents?.length;
      // Apply offset + pagination in memory
      finalResponse = allMatchedEvents
        .slice(
          Number(query?.offset),
          Number(query?.offset) + Number(query?.perPage),
        )
        .map((Event) => ({
          id: Event.id,
          name: Event?.name,
          startDate: Event?.startDate ?? '',
          endDate: Event?.endDate ?? '',
          description: Event?.description,
          registrationStartDate: Event?.registrationStartDate ?? '',
          registrationEndDate: Event?.registrationEndDate ?? '',
          isShowName: Event?.isShowName ?? false,
          isShowDescription: Event?.isShowDescription ?? false,
          isShowStartDate: Event?.isShowStartDate ?? false,
          isShowEndDate: Event?.isShowEndDate ?? false,
          isShowRegistrationStartDate:
            Event?.isShowRegistrationStartDate ?? false,
          isShowRegistrationEndDate: Event?.isShowRegistrationEndDate ?? false,
        }));

      return {
        EventDetails: finalResponse,
        count: totalCount,
      };
    } catch (err) {
      Logger.error('Error occured inside the filtred function', err?.message);
    }
  }
}
