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
  BadRequestException,
} from "@nestjs/common";
import type { Request } from "express";
import { DataSource } from "typeorm";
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
import { Doctor } from "@/doctor/entities/doctor.entity.js";
import { Reception } from "@/reception/entities/reception.entity.js";
import { checkClinicId } from "@/common/utils/check-access.js";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("working-hours")
export class WorkingHoursController {
  constructor(
    private readonly workingHoursService: WorkingHoursService,
    private readonly dataSource: DataSource,
  ) {}

  // Checks that the employee (doctor or reception) works in this clinic,
  // so an admin can't set working hours for staff of another clinic.
  private async checkEmployeeInClinic(userId: string, clinicId: string) {
    const doctor = await this.dataSource
      .getRepository(Doctor)
      .findOneBy({ user_id: userId });
    const reception = await this.dataSource
      .getRepository(Reception)
      .findOneBy({ user_id: userId });

    const employeeClinicId = doctor?.clinic_id ?? reception?.clinic_id;

    if (employeeClinicId !== clinicId) {
      throw new BadRequestException(
        "This employee doesn't work in this clinic",
      );
    }
  }

  //   * #################################
  @Post("clinic")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async createClinic(
    @Req() req: Request,
    @Body() createWorkingHourDto: CreateWHClinicDto,
  ) {
    // only the admin of this clinic
    await checkClinicId(req, this.dataSource, createWorkingHourDto.clinic_id);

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
  async updateClinic(
    @Req() req: Request,
    @Param("id") id: string,
    @Body() updateWorkingHourDto: UpdateWHClinicDto,
  ) {
    // only the admin of the clinic that owns these working hours
    const { data: workingHour } =
      await this.workingHoursService.findOneWorkingHourClinic(id);
    await checkClinicId(req, this.dataSource, workingHour.clinic_id);

    // if he moves them to another clinic, he must own that clinic too
    if (updateWorkingHourDto.clinic_id) {
      await checkClinicId(req, this.dataSource, updateWorkingHourDto.clinic_id);
    }

    return this.workingHoursService.updateWorkingHourClinic(
      id,
      updateWorkingHourDto,
    );
  }

  @Delete("clinic/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async removeClinic(@Req() req: Request, @Param("id") id: string) {
    // only the admin of the clinic that owns these working hours
    const { data: workingHour } =
      await this.workingHoursService.findOneWorkingHourClinic(id);
    await checkClinicId(req, this.dataSource, workingHour.clinic_id);

    return this.workingHoursService.removeWorkingHourClinic(id);
  }

  //   * #################################
  @Post("employee")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async createEmployee(
    @Req() req: Request,
    @Body() createWorkingHourDto: CreateWHEmployeeDto,
  ) {
    const { clinic_id, user_id } = createWorkingHourDto;

    // only the admin of this clinic
    await checkClinicId(req, this.dataSource, clinic_id);
    // and the employee must work in this clinic
    await this.checkEmployeeInClinic(user_id, clinic_id);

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
  async updateEmployee(
    @Req() req: Request,
    @Param("id") id: string,
    @Body() updateWorkingHourDto: UpdateWHEmployeeDto,
  ) {
    // only the admin of the clinic that owns these working hours
    const { data: workingHour } =
      await this.workingHoursService.findOneWorkingHourEmployee(id);
    await checkClinicId(req, this.dataSource, workingHour.clinic_id);

    // the clinic and employee after the update (new value or the old one)
    const newClinicId = updateWorkingHourDto.clinic_id ?? workingHour.clinic_id;
    const newUserId = updateWorkingHourDto.user_id ?? workingHour.user_id;

    // if he moves them to another clinic, he must own that clinic too
    if (updateWorkingHourDto.clinic_id) {
      await checkClinicId(req, this.dataSource, newClinicId);
    }

    // if the clinic or the employee changes, the employee must work in that clinic
    if (updateWorkingHourDto.clinic_id || updateWorkingHourDto.user_id) {
      await this.checkEmployeeInClinic(newUserId, newClinicId);
    }

    return this.workingHoursService.updateWorkingHourEmployee(
      id,
      updateWorkingHourDto,
    );
  }

  @Delete("employee/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async removeEmployee(@Req() req: Request, @Param("id") id: string) {
    // only the admin of the clinic that owns these working hours
    const { data: workingHour } =
      await this.workingHoursService.findOneWorkingHourEmployee(id);
    await checkClinicId(req, this.dataSource, workingHour.clinic_id);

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
