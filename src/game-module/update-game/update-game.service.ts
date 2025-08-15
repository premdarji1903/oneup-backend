import { Injectable } from '@nestjs/common';
import { CreateUpdateGameDto } from './dto/create-update-game.dto';
import { UpdateUpdateGameDto } from './dto/update-update-game.dto';

@Injectable()
export class UpdateGameService {
  create(createUpdateGameDto: CreateUpdateGameDto) {
    return 'This action adds a new updateGame';
  }

  findAll() {
    return `This action returns all updateGame`;
  }

  findOne(id: number) {
    return `This action returns a #${id} updateGame`;
  }

  update(id: number, updateUpdateGameDto: UpdateUpdateGameDto) {
    return `This action updates a #${id} updateGame`;
  }

  remove(id: number) {
    return `This action removes a #${id} updateGame`;
  }
}
