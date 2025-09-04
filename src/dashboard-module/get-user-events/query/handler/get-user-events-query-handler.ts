import { ICommandHandler, QueryHandler } from '@nestjs/cqrs';
import { GetUserEventsQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus } from '@nestjs/common';
import { GetUserResponseType } from '../../types';
import { GetEventByIdService } from 'src/event-module/get-event-by-id/get-event-by-id.service';

@QueryHandler(GetUserEventsQueryImpl)
export class GetUserEventsQueryHandler
  implements ICommandHandler<GetUserEventsQueryImpl>
{
  constructor(private readonly getEventByIdService: GetEventByIdService) {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(query: GetUserEventsQueryImpl): Promise<GetUserResponseType> {
    try {
      const { user } = query?.payload?.request;

      const eventRegistrationFB: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.EVENT_REGISTRATION,
      });

      const userRegisteredCollection = await eventRegistrationFB.collection();

      let getAllUserRegisteredEvents = await userRegisteredCollection
        .where('userId', '==', user?.userId)
        .where('isDeleted', '==', false)
        .get();

      getAllUserRegisteredEvents = getAllUserRegisteredEvents?.docs?.map(
        (data) => data?.data(),
      );

      if (!getAllUserRegisteredEvents?.length) {
        return {
          data: undefined,
          errors: [],
          status: HttpStatus.OK,
          message: 'Event Data Fetched successfully',
        };
      }
      //   fetch all the events from the get event by id
      const getEvents = getAllUserRegisteredEvents?.map(
        (data) => data?.eventId,
      );
      let getAllEvents = await Promise.all(
        getEvents?.map(async (event: any) => {
          const eventData = await this.getEventByIdService.getEventbyid({
            id: event,
          });
          return eventData?.data;
        }),
      );

      getAllEvents = getAllEvents?.filter(Boolean);

      return {
        data: getAllEvents,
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
}
