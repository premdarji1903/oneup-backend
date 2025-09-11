import { ICommandHandler, QueryHandler } from '@nestjs/cqrs';
import { GetEventsByStatusQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { events, getEventStatusCountResponse, statusEnum } from '../../types';

@QueryHandler(GetEventsByStatusQueryImpl)
export class GetEventsByStatusQueryHandler
  implements ICommandHandler<GetEventsByStatusQueryImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(
    query: GetEventsByStatusQueryImpl,
  ): Promise<getEventStatusCountResponse> {
    try {
      if (!query?.payload?.eventTypeId) {
        return {
          data: undefined,
          status: HttpStatus.CONFLICT,
          errors: [],
          message: `Please Provide EventType id`,
        };
      }
      const { eventTypeId, status } = query?.payload;

      const eventFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT,
      });

      const eventCollection = await eventFb.collection();

      // if the status is upcoming then display all the upcoming events

      if (status?.toUpperCase() === statusEnum.UPCOMING?.toUpperCase()) {
        let upcomingEvents = await eventCollection
          .where('isDeleted', '==', false)
          .orderBy('updatedAt', 'desc')
          .get();

        upcomingEvents = upcomingEvents?.docs?.length
          ? upcomingEvents?.docs?.map((data) => {
              return {
                id: data?.id,
                ...data?.data(),
              };
            })
          : [];

        const finalResponse: events[] = this.getEventsByStatus(
          upcomingEvents,
          status,
        );

        return {
          data: finalResponse,
          errors: [],
          status: HttpStatus.OK,
          message: 'Event Data Fetched successfully',
        };
      }
      let result = await eventCollection
        ?.where('eventTypes', 'array-contains', eventTypeId)
        .where('isDeleted', '==', false)
        .get();

      result = result?.docs?.length
        ? result?.docs?.map((data) => {
            return {
              id: data?.id,
              ...data?.data(),
            };
          })
        : [];

      const finalResponse: events[] = this.getEventsByStatus(result, status);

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

  getEventsByStatus(events: any, status: string): events[] | [] {
    status = status?.toUpperCase();
    const today: Date = new Date();
    today.setHours(0, 0, 0, 0); // normalize today (ignore time)

    if (!events?.length) return [];
    const finalEvents = events.filter((event) => {
      const start: Date = new Date(event.startDate);
      const end: Date = new Date(event.endDate);
      const registrationStartDate: Date = new Date(event.registrationStartDate);
      const registrationEndDate: Date = new Date(event.registrationEndDate);
      registrationStartDate.setHours(0, 0, 0, 0);
      registrationEndDate.setHours(0, 0, 0, 0);

      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);

      if (status === statusEnum.COMPLETED?.toUpperCase()) {
        return end < today;
      } else if (status === statusEnum.UPCOMING?.toUpperCase()) {
        return start > today;
      } else if (status === statusEnum.ONGOING?.toUpperCase()) {
        return registrationStartDate <= today && registrationEndDate >= today;
      }
      return false;
    });
    return finalEvents?.map((evnt: any) => {
      return {
        id: evnt?.id,
        name: evnt?.name,
        description: evnt?.description,
      };
    });
  }
}
