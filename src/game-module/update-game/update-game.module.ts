import { Module } from '@nestjs/common';
import { UpdateGameService } from './update-game.service';
import { UpdateGameController } from './update-game.controller';

@Module({
  controllers: [UpdateGameController],
  providers: [UpdateGameService],
})
export class UpdateGameModule {}
