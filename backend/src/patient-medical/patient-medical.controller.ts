import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { PatientMedicalService } from './patient-medical.service.js';
import { CreateMedical } from './dto/create-medical.dto.js';
import { UpdateMedical } from './dto/update-medical.dto.js';

// @UseGuards(JwtAuthGuard, RolesGuard)   // JWT first, then roles
@Controller('patient-medical')
export class PatientMedicalController {
    constructor(private readonly patientMedicalService: PatientMedicalService){}

    @Get()
    getAll(){
        return this.patientMedicalService.getAll();
    }

    @Get(':patientId')
    getMedical(
        @Param('patientId', ParseUUIDPipe) patientId: string,
    ) {
        return this.patientMedicalService.getMedicalByPatientId(patientId);
    }

    @Post(':patientId')
    setMedical(
        @Param('patientId', ParseUUIDPipe) patientId: string,
        @Body() dto: CreateMedical,
    ) {
        return this.patientMedicalService.setMedical(patientId, dto);
    }

    @Patch(':patientId')
    updateMedical(
        @Param('patientId', ParseUUIDPipe) patientId: string,
        @Body() dto: UpdateMedical,
    ) {
        return this.patientMedicalService.updateMedical(patientId, dto);
    }
}
