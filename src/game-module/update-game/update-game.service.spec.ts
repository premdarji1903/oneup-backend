import { Test, TestingModule } from '@nestjs/testing';
import { UpdateGameService } from './update-game.service';

describe('UpdateGameService', () => {
  let service: UpdateGameService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UpdateGameService],
    }).compile();

    service = module.get<UpdateGameService>(UpdateGameService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
