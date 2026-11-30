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
} from "@nestjs/common";
import { DoctorService } from "./doctor.service.js";
import { CreateDoctorDto } from "./dto/create-doctor.dto.js";
import { UpdateDoctorDto } from "./dto/update-doctor.dto.js";
import { RegisterDoctorDto } from "./dto/register-doctor.dto.js";
import { UpdateRegisterDoctorDto } from "./dto/update-register-doctor.dto.js";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { Roles } from "@/common/decorators/roles.decorator.js";
import { UserRole } from "@/common/enums/role.enum.js";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("doctor")
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Post()
  @Roles(UserRole.CLINIC_ADMIN, UserRole.CLINIC_ADMIN)
  create(@Body() createDoctorDto: CreateDoctorDto) {
    return this.doctorService.create(createDoctorDto);
  }

  @Post("register")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.CLINIC_ADMIN)
  register(@Body() dto: RegisterDoctorDto) {
    return this.doctorService.register(dto);
  }

  @Patch("register/:id")
  @Roles(UserRole.CLINIC_ADMIN)
  updateRegister(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateRegisterDoctorDto,
  ) {
    return this.doctorService.UpdateRegister(id, dto);
  }

  @Get()
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE)
  findAll() {
    return this.doctorService.findAll();
  }

  @Get("on-duty/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE)
  getOnDutyDoctors(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.getOnDutyDoctors(id);
  }

  @Get(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.PATIENT, UserRole.RECEPTION_EMPLOYEE)
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.findOne(id);
  }

  @Get("user/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.PATIENT, UserRole.RECEPTION_EMPLOYEE)
  findOneByUSerId(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.findOneByUSerId(id);
  }

  @Patch(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR)
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateDoctorDto: UpdateDoctorDto,
  ) {
    return this.doctorService.update(id, updateDoctorDto);
  }

  // my method endpoint for doctor profile

  @Get("Profile/:id")  
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.PATIENT, UserRole.RECEPTION_EMPLOYEE)
  findProfile(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.findDocProfile(id);
  }

  //------------------------------------------------

  @Delete(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR)
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.remove(id);
  }

  @Get("clinic/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.PATIENT, UserRole.RECEPTION_EMPLOYEE)
  getDoctorClinic(@Param("id", ParseUUIDPipe) id: string) {  
    return this.doctorService.getDoctorClinic(id);
  }
}
