import { ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";
import { plainToInstance } from "class-transformer";

@Injectable()
export class ParseFormDataPipe implements PipeTransform {
    constructor(private readonly dto: any) { }

    transform(value: any, metadata: ArgumentMetadata) {
        return plainToInstance(this.dto, value);
    }
}

export const convertToDTO = (dto) => {
    return new ParseFormDataPipe(dto)
}