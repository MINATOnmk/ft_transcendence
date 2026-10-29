
import { Controller, Get, Query } from '@nestjs/common';
import { ClinicSearchService } from './clinic-search.service.js';
import { SearchPagination } from './dto/search.dto.js';

@Controller('clinic-search')
export class ClinicSearchController {
  constructor(
    private readonly clinicSearchService: ClinicSearchService,
  ) {}

  @Get('doctors')
  searchDoctors(@Query() query: SearchPagination) {
    return this.clinicSearchService.searchDoctors(query);
  }

  // @Get('allSpecialitiesCities')
  // allSpecialitiesCities(){
  //   this.clinicSearchService.allSpecialitiesCities();
  // }

}
