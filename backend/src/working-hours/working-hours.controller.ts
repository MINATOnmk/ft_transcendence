import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  ParseUUIDPipe,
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
import { ClinicAccessService } from "@/common/access/clinic-access.service.js";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("working-hours")
export class WorkingHoursController {
  constructor(
    private readonly workingHoursService: WorkingHoursService,
    private readonly access: ClinicAccessService,
  ) {}

  //   * #################################
  @Post("clinic")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async createClinic(
    @Req() req: any,
    @Body() createWorkingHourDto: CreateWHClinicDto,
  ) {
    await this.access.assertClinic(req.user, createWorkingHourDto.clinic_id);
    return this.workingHoursService.createWorkingHourClinic(
      createWorkingHourDto,
    );
  }

  @Get("clinic")
  @Roles(UserRole.SUPER_ADMIN)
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
  findOneClinic(@Param("id", ParseUUIDPipe) id: string) {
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
  findOneByClinic(@Param("id", ParseUUIDPipe) id: string) {
    return this.workingHoursService.findOneWorkingHourByClinic(id);
  }

  @Patch("clinic/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async updateClinic(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateWHClinicDto,
  ) {
    const row = (await this.workingHoursService.findOneWorkingHourClinic(id))
      .data;
    await this.access.assertClinic(req.user, row.clinic_id);
    if (dto.clinic_id) await this.access.assertClinic(req.user, dto.clinic_id);
    return this.workingHoursService.updateWorkingHourClinic(id, dto);
  }

  @Delete("clinic/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async removeClinic(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    const row = (await this.workingHoursService.findOneWorkingHourClinic(id))
      .data;
    await this.access.assertClinic(req.user, row.clinic_id);
    return this.workingHoursService.removeWorkingHourClinic(id);
  }

  //   * #################################
  @Post("employee")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async createEmployee(
    @Req() req: any,
    @Body() createWorkingHourDto: CreateWHEmployeeDto,
  ) {
    const { clinic_id, user_id } = createWorkingHourDto;
    await this.access.assertClinic(req.user, clinic_id);
    await this.access.assertEmployeeInClinic(user_id, clinic_id);
    return this.workingHoursService.createWorkingHourEmployee(
      createWorkingHourDto,
    );
  }

  @Get("employee")
  @Roles(UserRole.SUPER_ADMIN)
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
  findOneEmployee(@Param("id", ParseUUIDPipe) id: string) {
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
  findAllByEmployee(@Param("id", ParseUUIDPipe) id: string): Promise<{
    success: boolean;
    data: WorkingHourEmployee[];
    timestamp: string;
  }> {
    return this.workingHoursService.findAllWorkingHourByEmployee(id);
  }

  @Patch("employee/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async updateEmployee(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateWHEmployeeDto,
  ) {
    const row = (await this.workingHoursService.findOneWorkingHourEmployee(id))
      .data;
    const clinicId = dto.clinic_id ?? row.clinic_id;
    await this.access.assertClinic(req.user, row.clinic_id);
    if (dto.clinic_id)
      await this.access.assertClinic(req.user, dto.clinic_id);
    await this.access.assertEmployeeInClinic(
      dto.user_id ?? row.user_id,
      clinicId,
    );
    return this.workingHoursService.updateWorkingHourEmployee(
      id,
      dto,
    );
  }

  @Delete("employee/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async removeEmployee(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    const row = (await this.workingHoursService.findOneWorkingHourEmployee(id))
      .data;
    await this.access.assertClinic(req.user, row.clinic_id);
    return this.workingHoursService.removeWorkingHourEmployee(id);
  }

  @Get("employee/clinic/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async findAllEmployeeByClinic(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    await this.access.assertClinic(req.user, id);
    return this.workingHoursService.findAllEmployeeByClinic(id);
  }
}
