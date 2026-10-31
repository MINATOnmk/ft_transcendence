import { Controller, Get, Post, Query, Param, Body } from '@nestjs/common';
import { PatientMedicalService } from './patient-medical.service.js';
import { CreateMedical } from './dto/create-medical.dto.js';

@Controller('patient-medical')
export class PatientMedicalController {
    constructor(private readonly patientMedicalService: PatientMedicalService){}

    @Get()
    getAll(){
        return this.patientMedicalService.getAll();
    }

    @Post(':patientId')
    setMedical(@Param('patientId') patientId: string, @Body() dto: CreateMedical,) {
        return this.patientMedicalService.setMedical(patientId, dto);
    }

    
}
