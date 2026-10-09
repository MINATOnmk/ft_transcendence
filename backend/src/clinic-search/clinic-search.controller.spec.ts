import { Test, TestingModule } from '@nestjs/testing';
import { ClinicSearchController } from './clinic-search.controller';

describe('ClinicSearchController', () => {
  let controller: ClinicSearchController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClinicSearchController],
    }).compile();

    controller = module.get<ClinicSearchController>(ClinicSearchController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
