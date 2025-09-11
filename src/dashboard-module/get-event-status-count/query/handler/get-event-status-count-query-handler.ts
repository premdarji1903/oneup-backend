import { ICommandHandler, QueryHandler } from '@nestjs/cqrs';
import { GetEventStatusCountQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import {
  countTypes,
  getEventStatusCountResponse,
  statusEnum,
} from '../../types';

@QueryHandler(GetEventStatusCountQueryImpl)
export class GetEventStatusCountQueryHandler
  implements ICommandHandler<GetEventStatusCountQueryImpl>
{
  constructor() {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(
    query: GetEventStatusCountQueryImpl,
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
      const { eventTypeId } = query?.payload;

      const eventFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT,
      });
      const eventCollection = await eventFb.collection();

      const eventTypeFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENTTYPE,
      });
      const getEventTypeName = await eventTypeFB.get(eventTypeId);

      if (getEventTypeName?.isDeleted) {
        return {
          data: undefined,
          errors: [],
          status: HttpStatus.CONFLICT,
          message: 'Event Type Is Deleted',
        };
      }

      // check if the event name is upcoming or not
      if (
        getEventTypeName?.eventTypeName
          ?.toLowerCase()
          ?.includes(statusEnum.UPCOMING?.toLowerCase())
      ) {
        // return the upcoming events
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

        const finalResponse = this.getEventStatusCount(
          upcomingEvents,
          statusEnum.UPCOMING,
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
        ? result?.docs?.map((data) => data?.data())
        : [];
      const finalResponse = this.getEventStatusCount(result);

      return {
        data: finalResponse,
        errors: [],
        status: HttpStatus.OK,
        message: 'Event Count Data Fetched successfully',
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

  getEventStatusCount(events: any, status?: any) {
    const today: Date = new Date();
    today.setHours(0, 0, 0, 0); // normalize today (ignore time)

    if (status === statusEnum.UPCOMING) {
      const counts: countTypes = {
        [statusEnum.UPCOMING]: 0,
      };

      // check if th length is exist or not
      if (!events?.length) {
        return counts;
      }

      events.forEach((event) => {
        const start: Date = new Date(event.startDate);
        const end: Date = new Date(event.endDate);

        start.setHours(0, 0, 0, 0);
        end.setHours(0, 0, 0, 0);

        if (start > today) {
          counts[statusEnum.UPCOMING]++;
        }
      });
      return counts;
    }

    const counts: countTypes = {
      [statusEnum.COMPLETED]: 0,
      [statusEnum.ONGOING]: 0,
    };

    // check if th length is exist or not
    if (!events?.length) {
      return counts;
    }

    events.forEach((event) => {
      const start: Date = new Date(event.startDate);
      const end: Date = new Date(event.endDate);
      const registrationStartDate: Date = new Date(event.registrationStartDate);
      const registrationEndDate: Date = new Date(event.registrationEndDate);
      registrationStartDate.setHours(0, 0, 0, 0);
      registrationEndDate.setHours(0, 0, 0, 0);

      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);

      if (end < today) {
        counts[statusEnum.COMPLETED]++;
      } else if (
        registrationStartDate <= today &&
        registrationEndDate >= today
      ) {
        counts[statusEnum.ONGOING]++;
      }
    });
    return counts;
  }
}
