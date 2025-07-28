import { Inject } from "@nestjs/common";
import { CommonService } from "@oneup/common/common.service";
import { fireBaseFunction } from "../helper";

export const oneup = (names?: any) => {
    return _oneup(names)
}

const _oneup = (names?: any): PropertyDecorator => {
    return (
        target: object,
        key?: string,
        descriptor?: TypedPropertyDescriptor<any>
    ) => {
        let _return: any;

        // this inject is used to inject commonService
        Inject(CommonService)(target, "commonService")

        descriptor.value = async function ({ ...args }: any) {
            const defaultOptions = {
                ...args,
                ...names,
                services: this.commonService
            }

            switch (key) {
                case ("fb"):
                    _return = await fireBaseFunction(defaultOptions);

                default:
                    break;
            }
            return _return
        };
    };
}