import { Test, TestingModule } from '@nestjs/testing';
import { ClinicSearchService } from './clinic-search.service';

describe('ClinicSearchService', () => {
  let service: ClinicSearchService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClinicSearchService],
    }).compile();

    service = module.get<ClinicSearchService>(ClinicSearchService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
