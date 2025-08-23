import { Injectable, CanActivate, ExecutionContext, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { oneup } from '../oneup';
import { collections, RoleEnum } from '@oneup/common/enum';
import { firebaseFunctionsTypes } from '../types';

@Injectable()
export class RoleGuards implements CanActivate {
    constructor(private reflector: Reflector) { }

    @oneup()
    async fb({ ...options }: any): Promise<any> {
        return options
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        try {
            const request = context?.switchToHttp()?.getRequest()
            const token: string = request?.headers["authorization"]
            const requiredRoles: any = this.reflector.get<string[]>('Role', context.getHandler());
            const allowRoles = requiredRoles[0]?.allow[0]
            if (!token) {
                throw new HttpException(
                    {
                        status: HttpStatus.UNAUTHORIZED,
                        message: 'Authorization token is missing',
                    },
                    HttpStatus.UNAUTHORIZED
                );
            }
            // find the token in the db
            const sessionFb: firebaseFunctionsTypes = await this.fb({
                collectionName: collections.SESSION
            })
            const sessionCollection = await sessionFb.collection()
            let isTokenExistOrNot = await sessionCollection.where("token", "==", token).get();

            if (isTokenExistOrNot?.empty) {
                throw new HttpException(
                    {
                        status: HttpStatus.UNAUTHORIZED,
                        message: 'Your Session Expired',
                    },
                    HttpStatus.UNAUTHORIZED
                );
            }
            const docRef = isTokenExistOrNot.docs[0];
            const session = { id: docRef.id, ...docRef.data() };
            const expiresAt = session.expiresAt.toDate(); // Firestore timestamp → JS Date
            const now = new Date();
            if (expiresAt <= now) {
                await sessionFb.delete(session?.id)
                Logger.log("Session Removed SuccessFully")

                throw new HttpException(
                    {
                        status: HttpStatus.UNAUTHORIZED,
                        message: 'Your session has expired',
                    },
                    HttpStatus.UNAUTHORIZED
                );
            }

            if (allowRoles > RoleEnum.ADMIN) {
                throw new HttpException(
                    {
                        status: HttpStatus.CONFLICT,
                        message: 'You are not allowed to makes this Requets',
                    },
                    HttpStatus.CONFLICT
                );
            }

            if (session) {
                request.user = session;
            }

            return true;
        }
        catch (err) {
            if (!(err instanceof HttpException)) {
                throw new HttpException(err?.message || 'Unauthorized', HttpStatus.UNAUTHORIZED);
            }
            throw err;
        }
    }
}
