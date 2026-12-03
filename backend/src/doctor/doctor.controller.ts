import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  UseGuards,
  Req,
} from "@nestjs/common";
import type { Request } from "express";
import { DataSource } from "typeorm";
import { DoctorService } from "./doctor.service.js";
import { CreateDoctorDto } from "./dto/create-doctor.dto.js";
import { UpdateDoctorDto } from "./dto/update-doctor.dto.js";
import { RegisterDoctorDto } from "./dto/register-doctor.dto.js";
import { UpdateRegisterDoctorDto } from "./dto/update-register-doctor.dto.js";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { Roles } from "@/common/decorators/roles.decorator.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { Doctor } from "./entities/doctor.entity.js";
import { checkClinicId, checkUserId } from "@/common/utils/check-access.js";
import { Clinic } from "@/clinic/entities/clinic.entity.js";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("doctor")
export class DoctorController {
  constructor(
    private readonly doctorService: DoctorService,
    private readonly dataSource: DataSource,
  ) {}

  private async checkCanEditDoctor(req: Request, doctor: Doctor) {
    const user = req.user as { role: UserRole };

    if (user.role === UserRole.DOCTOR) {
      checkUserId(req, doctor.user_id);
    } else {
      await checkClinicId(req, this.dataSource, doctor.clinic_id);
    }
  }

  @Post()
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async create(@Req() req: Request, @Body() createDoctorDto: CreateDoctorDto) {
    await checkClinicId(req, this.dataSource, createDoctorDto.clinic_id);
    return this.doctorService.create(createDoctorDto);
  }

  @Post("register")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async register(@Req() req: Request, @Body() dto: RegisterDoctorDto) {
    await checkClinicId(req, this.dataSource, dto.clinic_id);
    return this.doctorService.register(dto);
  }

  @Patch("register/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async updateRegister(
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateRegisterDoctorDto,
  ) {
    const user = req.user as {
      userId: string;
      email: string;
      role: UserRole;
    };
    const clinic = await this.dataSource.getRepository(Clinic).findOne({
      where: { created_by: { user_id: user.userId } },
    });
    await checkClinicId(req, this.dataSource, clinic?.id ?? "");
    return this.doctorService.UpdateRegister(id, dto);
  }

  @Get()
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async findAll(@Req() req: Request) {
    return this.doctorService.findAll();
  }

  @Get("on-duty/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async getOnDutyDoctors(
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    await checkClinicId(req, this.dataSource, id);
    return this.doctorService.getOnDutyDoctors(id);
  }

  @Get(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.PATIENT,
    UserRole.RECEPTION_EMPLOYEE,
  )
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.findOne(id);
  }

  @Get("user/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.PATIENT,
    UserRole.RECEPTION_EMPLOYEE,
  )
  findOneByUSerId(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.findOneByUSerId(id);
  }

  @Patch(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR)
  async update(
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateDoctorDto: UpdateDoctorDto,
  ) {
    const { data: doctor } = await this.doctorService.findOne(id);
    await this.checkCanEditDoctor(req, doctor);
    return this.doctorService.update(id, updateDoctorDto);
  }

  // my method endpoint for doctor profile

  @Get("Profile/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.PATIENT,
    UserRole.RECEPTION_EMPLOYEE,
  )
  findProfile(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.findDocProfile(id);
  }

  //------------------------------------------------

  @Delete(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR)
  async remove(@Req() req: Request, @Param("id", ParseUUIDPipe) id: string) {
    const { data: doctor } = await this.doctorService.findOne(id);
    await this.checkCanEditDoctor(req, doctor);
    return this.doctorService.remove(id);
  }

  @Get("clinic/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.PATIENT,
    UserRole.RECEPTION_EMPLOYEE,
  )
  getDoctorClinic(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.getDoctorClinic(id);
  }
}
