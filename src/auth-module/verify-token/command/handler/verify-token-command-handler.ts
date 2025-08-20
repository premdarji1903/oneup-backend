import { CommandHandler, ICommandHandler } from "@nestjs/cqrs"
import { collections, firebaseFunctionsTypes, oneup } from "@oneup/common"
import { HttpStatus, Logger } from "@nestjs/common";
import { VerifyTokenCommandImpl } from "../impl";

@CommandHandler(VerifyTokenCommandImpl)
export class VerifyTokenCommandHandler
    implements ICommandHandler<VerifyTokenCommandImpl> {
    constructor(
    ) { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options.return(options)
    }

    async execute(command: VerifyTokenCommandImpl): Promise<any> {
        try {
            const { id } = command?.payload
            const sessionFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.SESSION
            })
            // check if the  is valid or not
            const sessionCollection = await sessionFb.collection()
            let isTokenExistOrNot = await sessionCollection.where("token", "==", id).get();

            if (isTokenExistOrNot?.empty) {
                return {
                    errors: [],
                    status: HttpStatus.UNAUTHORIZED,
                    message: 'Your Session Expired',
                };
            }
            const docRef = isTokenExistOrNot.docs[0];
            const session = { id: docRef?.id, ...docRef.data() };
            const expiresAt = session?.expiresAt?.toDate(); // Firestore timestamp → JS Date
            const now = new Date();
            if (expiresAt <= now) {
                await sessionFb.delete(session?.id)
                Logger.log("Session Removed SuccessFully")

                return {
                    errors: [],
                    status: HttpStatus.UNAUTHORIZED,
                    message: 'Your Session Expired',
                };
            }

            // send player id to the user 
            return {
                errors: [],
                status: HttpStatus.OK,
                message: 'Session Verified Successfully',
            };
        } catch (err) {
            return {
                status: HttpStatus.CONFLICT,
                errors: [err?.message],
                message: `Server Error`,
            };
        }
    }

}
