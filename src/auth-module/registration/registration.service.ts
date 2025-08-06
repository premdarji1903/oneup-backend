import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { RegistrationCommandImpl } from './command/impl';
import { createUserPayload } from './types/registration-types';

@Injectable()
export class RegistrationService {
    constructor(private commandBus: CommandBus) { }

    async registration(payload: createUserPayload): Promise<any> {
        return this.commandBus.execute(new RegistrationCommandImpl(payload))
    }
}
