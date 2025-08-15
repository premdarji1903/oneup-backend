import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UpdateGameService } from './update-game.service';
import { CreateUpdateGameDto } from './dto/create-update-game.dto';
import { UpdateUpdateGameDto } from './dto/update-update-game.dto';

@Controller('update-game')
export class UpdateGameController {
  constructor(private readonly updateGameService: UpdateGameService) {}

  @Post()
  create(@Body() createUpdateGameDto: CreateUpdateGameDto) {
    return this.updateGameService.create(createUpdateGameDto);
  }

  @Get()
  findAll() {
    return this.updateGameService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.updateGameService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUpdateGameDto: UpdateUpdateGameDto) {
    return this.updateGameService.update(+id, updateUpdateGameDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.updateGameService.remove(+id);
  }
}
