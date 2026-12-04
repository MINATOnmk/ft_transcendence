import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { PatientMedicalService } from './patient-medical.service.js';
import { CreateMedical } from './dto/create-medical.dto.js';
import { UpdateMedical } from './dto/update-medical.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { UserRole } from '../common/enums/role.enum.js';
import { ClinicAccessService, type AuthUser } from '../common/access/clinic-access.service.js';

type AuthRequest = { user: AuthUser };

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('patient-medical')
export class PatientMedicalController {
    constructor(
        private readonly patientMedicalService: PatientMedicalService,
        private readonly access: ClinicAccessService,
    ){}

    // lists every medical record of the platform, so it can't be scoped to one clinic: super admin only
    @Roles(UserRole.SUPER_ADMIN)
    @Get()
    getAll(){
        return this.patientMedicalService.getAll();
    }

    @Roles(UserRole.PATIENT)
    @Get('me')
    getMyMedical(@Req() req: AuthRequest) {
        return this.patientMedicalService.getMedicalByUserId(req.user.userId);
    }

    @Roles(UserRole.PATIENT)
    @Post('me')
    setMyMedical(
        @Req() req: AuthRequest,
        @Body() dto: CreateMedical,
    ) {
        return this.patientMedicalService.setMedicalByUserId(req.user.userId, dto);
    }

    @Roles(UserRole.PATIENT)
    @Patch('me')
    updateMyMedical(
        @Req() req: AuthRequest,
        @Body() dto: UpdateMedical,
    ) {
        return this.patientMedicalService.updateMedicalByUserId(req.user.userId, dto);
    }

    @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Get(':patientId')
    async getMedical(
        @Param('patientId', ParseUUIDPipe) patientId: string,
        @Req() req: AuthRequest,
    ) {
        await this.access.assertCanAccessPatient(req.user, patientId);
        return this.patientMedicalService.getMedicalByPatientId(patientId);
    }

    @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Post(':patientId')
    async setMedical(
        @Param('patientId', ParseUUIDPipe) patientId: string,
        @Body() dto: CreateMedical,
        @Req() req: AuthRequest,
    ) {
        await this.access.assertCanAccessPatient(req.user, patientId);
        return this.patientMedicalService.setMedical(patientId, dto);
    }

    @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Patch(':patientId')
    async updateMedical(
        @Param('patientId', ParseUUIDPipe) patientId: string,
        @Body() dto: UpdateMedical,
        @Req() req: AuthRequest,
    ) {
        await this.access.assertCanAccessPatient(req.user, patientId);
        return this.patientMedicalService.updateMedical(patientId, dto);
    }

}
