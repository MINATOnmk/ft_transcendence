import { Controller, Get, Post } from '@nestjs/common';
import { PatientMedicalService } from './patient-medical.service.js';

@Controller('patient-medical')
export class PatientMedicalController {
    constructor(private readonly patientMedicalService: PatientMedicalService){}


    @Get()
    getAll(){
        return this.patientMedicalService.getAll();
    }

    @Post()
    setMedical(){
        
    }


}
