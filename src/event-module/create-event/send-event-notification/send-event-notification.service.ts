import { Injectable, Logger } from '@nestjs/common';
import { collections, CommonService, EmailConfigurationService, firebaseFunctionsTypes, oneup } from '@oneup/common';
import { eventEmailTemplate } from '../template';

@Injectable()
export class SendEventNotificationService {

    private readonly sendEmail: EmailConfigurationService

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    constructor(
        private readonly commonService: CommonService
    ) {
        this.sendEmail = this.commonService.getEmailService()
    }
    async sendEmailToUsers(eventName: string, startDate: string, endDate: string) {
        try {
            // get all active users from db
            const userFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.USER
            })
            const userCollections = await userFB.collection()
            let getAllActiveUsers = await userCollections.where('isOtpVerified', '==', true).where("isDeleted", "==", false).where("role", "==", 60).get();

            if (getAllActiveUsers?.docs?.length) {
                getAllActiveUsers = getAllActiveUsers?.docs?.map((user: any) => {
                    return {
                        id: user?.id,
                        ...user?.data()
                    }
                })
            }

            const getEmails: string[] = getAllActiveUsers?.length ? getAllActiveUsers?.map((data) => data?.email) : []
            if (getEmails?.length) {
                getEmails?.forEach(async (email) => {
                    await this.sendEmail.sendEmail({
                        email,
                        subject: `📢 You’re Invited: Upcoming Event – ${eventName}`,
                        html: eventEmailTemplate(eventName, startDate, endDate)
                    })
                })
            }
        }
        catch (err) {
            Logger.error("Error occured inside the sendEmailToUsers function --->", err?.message)
        }
    }
}
