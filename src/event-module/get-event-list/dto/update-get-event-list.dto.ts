import { PartialType } from '@nestjs/mapped-types';
import { CreateGetEventListDto } from './create-get-event-list.dto';

export class UpdateGetEventListDto extends PartialType(CreateGetEventListDto) {}
