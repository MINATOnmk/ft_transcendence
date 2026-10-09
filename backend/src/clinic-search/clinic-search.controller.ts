import { Controller, Get, Query } from '@nestjs/common';
import { ClinicSearchService } from './clinic-search.service.js';

@Controller('clinic-search')
export class ClinicSearchController {
    constructor(private readonly clinicSearchServer: ClinicSearchService){}

    @Get()
    search(@Query('city') city: string, @Query('description') description: string){
        return  this.clinicSearchServer.search(city, description);
    }
}
