
import { Controller, Get, Query } from '@nestjs/common';
import { ClinicSearchService } from './clinic-search.service.js';

@Controller('clinic-search')
export class ClinicSearchController {
  constructor(
    private readonly clinicSearchService: ClinicSearchService,
  ) {}

  @Get('doctors')
  searchDoctors(
    @Query('name') name?: string,
    @Query('specialty') specialty?: string,
    @Query('city') city?: string,
  ) {
    return this.clinicSearchService.searchDoctors(
      name,
      specialty,
      city,
    );
  }

  @Get('allSpecialitiesCities')
  allSpecialitiesCities(){
    this.clinicSearchService.allSpecialitiesCities();
  }
  
  

}
