import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Req, UseGuards } from '@nestjs/common';
import { PatientService } from './patient.service.js';
import { CreatePatientDto } from './dto/update-patient.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { UserRole } from '../common/enums/role.enum.js';
import { User } from '../users/entities/user.entity.js';

// @UseGuards(JwtAuthGuard, RolesGuard)   // JWT first, then roles
@Controller('patient')
export class PatientController {

    constructor(private readonly patientService : PatientService) {}

    @Roles(UserRole.PATIENT)
    @Get('me')
    getMe(@Req() req : any) {
        return this.patientService.findByUserId(req.user.userId);
    }

    @Roles(UserRole.PATIENT)
    @Patch('me')
    updateMe(@Body() dto: CreatePatientDto, @Req() req : any) {
        return  this.patientService.updateByUserId(req.user.userId, dto);
    }

    // @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Get()
    findAll() {
        return this.patientService.findAll();
    }

    // get the patient profile linked to a user account (used by the frontend AuthContext)
    @Get('user/:id')
    findByUserIdParam(@Param('id', ParseUUIDPipe) id: string) {
        return this.patientService.findOneByUserId(id);
    }

    // @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Get(':id')
    findPatientById(@Param('id', ParseUUIDPipe) id: string) {
        return this.patientService.findPatientById(id); 
    }
    
    // @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Patch(':id')
    update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CreatePatientDto) {
        console.log("gereee");
        console.log(id);
        return this.patientService.updateById(id, dto);
    }

    // delete a super user by id
    // @Roles(UserRole.CLINIC_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE, UserRole.SUPER_ADMIN)
    @Delete(":id")
    async deletePatientById(@Param('id', ParseUUIDPipe) id : string) {
        await this.patientService.deletePatientById(id);
        return {message : "deleted successfully"}
    }
}
