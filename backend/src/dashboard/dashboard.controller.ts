import { Controller, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service.js';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '@/auth/guards/roles.guard.js';
import { Roles } from '@/common/decorators/roles.decorator.js';
import { UserRole } from '@/common/enums/role.enum.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('super-user/dashboard')
export class DashboardController {

    constructor(
        private readonly dashboardService : DashboardService
    )
    {}

    @Get()
    getDashboardStats() {
        return this.dashboardService.getDashboardStats();
    }
}
