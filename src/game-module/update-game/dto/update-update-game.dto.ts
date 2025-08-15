import { PartialType } from '@nestjs/mapped-types';
import { CreateUpdateGameDto } from './create-update-game.dto';

export class UpdateUpdateGameDto extends PartialType(CreateUpdateGameDto) {}
