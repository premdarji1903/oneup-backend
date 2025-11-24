import { ICommandHandler, QueryHandler } from '@nestjs/cqrs';
import { GetUserDashboardQueryImpl } from '../impl';
import { collections, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { HttpStatus, Logger } from '@nestjs/common';
import { EventTypeListService } from 'src/event-module/event-type-list/event-type-list.service';
import { GetEventsByStatusService } from 'src/dashboard-module/get-events-by-status/get-events-by-status.service';
import { statusEnum } from 'src/dashboard-module/get-event-status-count/types';
import { Request } from 'express';
import { GetUserEventsService } from 'src/dashboard-module/get-user-events/get-user-events.service';

@QueryHandler(GetUserDashboardQueryImpl)
export class GetUserDashboardQueryHandler
  implements ICommandHandler<GetUserDashboardQueryImpl>
{
  constructor(
    private readonly eventTypeListService: EventTypeListService,
    private readonly getEventsByStatusService: GetEventsByStatusService,
    private readonly getUserEventsService: GetUserEventsService,
  ) {}

  @oneup()
  async fb({ ...options }: any): Promise<any> {
    return options.return(options);
  }

  async execute(query: GetUserDashboardQueryImpl): Promise<any> {
    try {
      const upcomignEventData: string = await this.fetchUpcomingEvent();
      let upcomignEventDataResponse =
        await this.fetchUpcomignEventData(upcomignEventData);
      upcomignEventDataResponse = upcomignEventDataResponse?.data;

      const adDetails = await this.fetchAdDetails();
      const registrationEventData = await this.fetchRegistrationEvent(
        query?.payload?.request,
      );
      const finalResponse = {
        upcomingEvents: {
          data: upcomignEventDataResponse ?? [],
          count: upcomignEventDataResponse?.length || 0,
          id: upcomignEventData,
        },
        adDetails: {
          id: adDetails?.id ?? '',
          adName: adDetails?.adName ?? '',
          adDescription: adDetails?.adDescription ?? '',
          image: adDetails?.image,
          isActive: adDetails?.isActive ?? '',
        },
        registrationEvents: {
          data: registrationEventData?.data ?? [],
          count: registrationEventData?.data?.length || 0,
        },
      };
      return {
        data: finalResponse,
        errors: [],
        status: HttpStatus.OK,
        message: 'Dashboard Data Fetched successfully',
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

  async fetchUpcomingEvent(): Promise<string> {
    try {
      const upcomignEventData: Promise<any> =
        await this.eventTypeListService.getAllEventTypes({
          page: 1,
          perPage: 20,
          search: 'Upcoming event',
        });
      const upcomingEventData =
        (await upcomignEventData)?.data?.EventTypeDetails || [];
      const upcomingEventId = upcomingEventData[0]?.id || null;
      return upcomingEventId;
    } catch (err) {
      Logger.error('Error fetching upcoming events', err?.message);
    }
  }

  async fetchUpcomignEventData(eventTypeId: string) {
    try {
      return await this.getEventsByStatusService.getEventsByStatus(
        eventTypeId,
        statusEnum.UPCOMING,
      );
    } catch (err) {
      Logger.error('Error fetching upcoming event data', err?.message);
    }
  }

  async fetchAdDetails() {
    try {
      const AddFb: firebaseFunctionsTypes = await this.fb({
        collectionName: collections.AD,
      });
      const AddCollection = await AddFb?.collection();
      let queryResult = await AddCollection.orderBy('createdAt', 'desc').get();
      queryResult = queryResult?.docs[0];
      return {
        id: queryResult?.id,
        ...queryResult?.data(),
      };
    } catch (err) {
      Logger.error('Error fetching additional details', err?.message);
    }
  }

  async fetchRegistrationEvent(request: Request) {
    try {
      return await this.getUserEventsService.getUserEvents({ request });
    } catch (err) {
      Logger.error('Error fetching registration event', err?.message);
    }
  }
}
