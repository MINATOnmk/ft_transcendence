import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { PatientService } from './patient.service.js';
import { UpdatePatientDto } from './dto/update-patient.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../auth/enums/role.enum.js';

@UseGuards(JwtAuthGuard, RolesGuard)   // JWT first, then roles
@Roles(UserRole.PATIENT)
@Controller('patient')
export class PatientController {

    constructor(private readonly patientService : PatientService) {}

    @Get('me')
    getMe(@Req() req : any) {
        return this.patientService.findByUserId(req.user.userId);
    }

    @Patch('me')
    updateMe(@Body() dto: UpdatePatientDto, @Req() req : any) {
        return  this.patientService.updateByUserId(req.user.userId, dto);
    }
}
