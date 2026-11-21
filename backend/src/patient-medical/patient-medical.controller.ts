import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { PatientMedicalService } from './patient-medical.service.js';
import { CreateMedical } from './dto/create-medical.dto.js';
import { UpdateMedical } from './dto/update-medical.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { UserRole } from '../common/enums/role.enum.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('patient-medical')
export class PatientMedicalController {
    constructor(private readonly patientMedicalService: PatientMedicalService){}

    @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Get()
    getAll(){
        return this.patientMedicalService.getAll();
    }

    @Roles(UserRole.PATIENT)
    @Get('me')
    getMyMedical(@Req() req: { user: { userId: string } }) {
        return this.patientMedicalService.getMedicalByUserId(req.user.userId);
    }

    @Roles(UserRole.PATIENT)
    @Post('me')
    setMyMedical(
        @Req() req: { user: { userId: string } },
        @Body() dto: CreateMedical,
    ) {
        return this.patientMedicalService.setMedicalByUserId(req.user.userId, dto);
    }

    @Roles(UserRole.PATIENT)
    @Patch('me')
    updateMyMedical(
        @Req() req: { user: { userId: string } },
        @Body() dto: UpdateMedical,
    ) {
        return this.patientMedicalService.updateMedicalByUserId(req.user.userId, dto);
    }

    @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Get(':patientId')
    getMedical(
        @Param('patientId', ParseUUIDPipe) patientId: string,
    ) {
        return this.patientMedicalService.getMedicalByPatientId(patientId);
    }

    @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Post(':patientId')
    setMedical(
        @Param('patientId', ParseUUIDPipe) patientId: string,
        @Body() dto: CreateMedical,
    ) {
        return this.patientMedicalService.setMedical(patientId, dto);
    }

    @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Patch(':patientId')
    updateMedical(
        @Param('patientId', ParseUUIDPipe) patientId: string,
        @Body() dto: UpdateMedical,
    ) {
        return this.patientMedicalService.updateMedical(patientId, dto);
    }

}
