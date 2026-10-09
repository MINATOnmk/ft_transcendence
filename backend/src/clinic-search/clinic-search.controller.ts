import { Controller, Get, Query } from '@nestjs/common';
import { ClinicSearchService } from './clinic-search.service.js';

@Controller('clinic-search')
export class ClinicSearchController {
    constructor(private readonly clinicSearchServer: ClinicSearchService){}

    @Get()
    search(
        @Query('city') city?: string,
        @Query('specialty') specialty?: string,
        @Query('speciality') speciality?: string,
        @Query('doctorName') doctorName?: string,
        @Query('description') description?: string,
    ) {
        return this.clinicSearchServer.search(
            city,
            specialty,
            doctorName,
            description,
        );
    }
}
