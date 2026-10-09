import { Injectable } from '@nestjs/common';
import { ClinicService } from '../clinic/clinic.service.js';

@Injectable()
export class ClinicSearchService {
    constructor(private readonly clinicService: ClinicService){}

    search(city?: string, description?: string){
        // return this.clinicService.findByCityDesc(city, description)
    }
}
