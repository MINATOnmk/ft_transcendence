import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from "@nestjs/common";
import { WorkingHoursService } from "./working-hours.service.js";
import { CreateWHEmployeeDto } from "./dto/create-working-hour-employee.dto.js";
import { UpdateWHEmployeeDto } from "./dto/update-working-hour-employee.dto.js";
import { CreateWHClinicDto } from "./dto/create-working-hour-clinic.dto.js";
import { UpdateWHClinicDto } from "./dto/update-working-hour-clinic.dto.js";
import { WorkingHourEmployee } from "./entities/working-hour-employee.entity.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { Roles } from "@/common/decorators/roles.decorator.js";
import { UserRole } from "@/common/enums/role.enum.js";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("working-hours")
export class WorkingHoursController {
  constructor(private readonly workingHoursService: WorkingHoursService) {}

  //   * #################################
  @Post("clinic")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  createClinic(@Body() createWorkingHourDto: CreateWHClinicDto) {
    return this.workingHoursService.createWorkingHourClinic(
      createWorkingHourDto,
    );
  }

  @Get("clinic")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  findAllClinic() {
    return this.workingHoursService.findAllWorkingHourClinic();
  }

  @Get("clinic/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.PATIENT,
    UserRole.RECEPTION_EMPLOYEE,
  )
  findOneClinic(@Param("id") id: string) {
    return this.workingHoursService.findOneWorkingHourClinic(id);
  }

  @Get("clinic/byClinic/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.PATIENT,
    UserRole.RECEPTION_EMPLOYEE,
  )
  findOneByClinic(@Param("id") id: string) {
    return this.workingHoursService.findOneWorkingHourByClinic(id);
  }

  @Patch("clinic/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  updateClinic(
    @Param("id") id: string,
    @Body() updateWorkingHourDto: UpdateWHClinicDto,
  ) {
    return this.workingHoursService.updateWorkingHourClinic(
      id,
      updateWorkingHourDto,
    );
  }

  @Delete("clinic/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  removeClinic(@Param("id") id: string) {
    return this.workingHoursService.removeWorkingHourClinic(id);
  }

  //   * #################################
  @Post("employee")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  createEmployee(@Body() createWorkingHourDto: CreateWHEmployeeDto) {
    return this.workingHoursService.createWorkingHourEmployee(
      createWorkingHourDto,
    );
  }

  @Get("employee")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  findAllEmployee() {
    return this.workingHoursService.findAllWorkingHourEmployee();
  }

  @Get("employee/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.PATIENT,
    UserRole.RECEPTION_EMPLOYEE,
  )
  findOneEmployee(@Param("id") id: string) {
    return this.workingHoursService.findOneWorkingHourEmployee(id);
  }

  @Get("employee/ByEmpoyee/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.PATIENT,
    UserRole.RECEPTION_EMPLOYEE,
  )
  findAllByEmployee(@Param("id") id: string): Promise<{
    success: boolean;
    data: WorkingHourEmployee[];
    timestamp: string;
  }> {
    return this.workingHoursService.findAllWorkingHourByEmployee(id);
  }

  @Patch("employee/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  updateEmployee(
    @Param("id") id: string,
    @Body() updateWorkingHourDto: UpdateWHEmployeeDto,
  ) {
    return this.workingHoursService.updateWorkingHourEmployee(
      id,
      updateWorkingHourDto,
    );
  }

  @Delete("employee/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  removeEmployee(@Param("id") id: string) {
    return this.workingHoursService.removeWorkingHourEmployee(id);
  }

  @Get("employee/clinic/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.PATIENT,
    UserRole.RECEPTION_EMPLOYEE,
  )
  findAllEmployeeByClinic(@Param("id") id: string) {
    return this.workingHoursService.findAllEmployeeByClinic(id);
  }
}
