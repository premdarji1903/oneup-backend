import { Logger } from '@nestjs/common';
import { firebaseFunctionsTypes } from '../types';
export const fireBaseFunction = async (defaultOptions: any): Promise<firebaseFunctionsTypes> => {
    const collectionName = defaultOptions?.collectionName
    try {
        let firebaseService = await defaultOptions?.services
        firebaseService = firebaseService?.getFireBaseConfigService()
        // call this to intialized the collection
        firebaseService.getCollection(collectionName)
        return {
            create: async (data: any) => {
                try {
                    return await firebaseService.create(data)
                }
                catch (err) {
                    Logger.error("Error occured inside the create function", err.message)
                }
            },
            get: async (id: string) => {
                try {
                    return await firebaseService.get(id)
                }
                catch (err) {
                    Logger.error("Error occured inside the get function", err.message)
                }
            },

            update: async (id: string, data: any) => {
                try {
                    return await firebaseService.update(id, data)
                }
                catch (err) {
                    Logger.error("Error occured inside the update function", err.message)
                }
            },

            delete: async (id: string) => {
                try {
                    return await firebaseService.delete(id)
                }
                catch (err) {
                    Logger.error("Error occured inside the delete function", err.message)
                }
            },

            getAllData: async () => {
                try {
                    return await firebaseService.getAllData()
                }
                catch (err) {
                    Logger.error("Error occured inside the getAllData function", err.message)
                }
            },
            collection: async () => {
                try {
                    return await firebaseService.getFirebaseCollection()
                }
                catch (err) {
                    Logger.error("Error occured inside the collection function", err.message)
                }
            }
        }

    }
    catch (err) {
        Logger.log("err---->", err?.message);
    }
};


