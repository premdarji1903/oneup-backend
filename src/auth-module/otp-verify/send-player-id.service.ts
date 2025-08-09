import { Injectable, Logger } from "@nestjs/common";
import { collections, CommonService, EmailConfigurationService, firebaseFunctionsTypes, oneup } from "@oneup/common";
import { generateRegistrationEmailHTML } from "./template";

@Injectable()
export class SendPalyerIdToEmail {
    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }
    private readonly sendEmailService: EmailConfigurationService
    constructor(private readonly commonService: CommonService) {
        this.sendEmailService = this.commonService.getEmailService()
    }
    async sendPlayerId(userId: string) {
        try {
            const userFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.USER
            })
            // find out the user details based on the id
            const userDetails = await userFB.get(userId)
            // check if the user is paid or not
            const { isPaid, name } = userDetails
            const firstName: string = name?.split(" ")[0] ?? ''
            const lastName: string = name?.split(" ")[1] ?? ''
            const playerId: string = await this.generatePlayerId(firstName, lastName, isPaid)
            // check if the playerId is generated then update the user playerId
            if (playerId) {
                const updatedUserData = await userFB.update(userId, { playerId })
                if (updatedUserData) {
                    await this.sendEmailService.sendEmail({
                        email: userDetails?.email,
                        html: generateRegistrationEmailHTML(playerId, name),
                        subject: 'Welcome to 1 UP! Your Player ID is Ready 🎮'
                    })
                }
            }
        }
        catch (err) {
            Logger.error('Error occured inside the sendPlayerId Function---->', err?.message)
        }
    }
    async generatePlayerId(firstName: string, lastName: string, isPaid: string): Promise<string> {
        let counter: number = 1;
        let baseId: string = `${firstName[0]?.toUpperCase()}${lastName[0]?.toUpperCase()}`;
        let prefix: string = isPaid === 'false' ? '0' : '1';
        let playerId: string = `${prefix}${baseId}${String(counter).padStart(4, '0')}`;

        let exists: boolean = true;

        while (exists) {
            const userFB: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.USER
            })
            const userCollection = await userFB.collection()
            // Check if this playerId already exists in Firestore
            const snapshot = await userCollection.where('playerId', '==', playerId).where("isDeleted", "==", false).get();
            if (snapshot.empty) {
                exists = false;
            } else {
                counter++;
                playerId = `${prefix}${baseId}${String(counter).padStart(4, '0')}`;
            }
        }
        return playerId;
    }
}
