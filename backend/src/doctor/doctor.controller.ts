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
  ForbiddenException,
  UseInterceptors,
  UploadedFile,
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
import { ClinicAccessService } from "@/common/access/clinic-access.service.js";
import { imageUpload } from "@/common/upload/image-upload.js";
import { unlink } from "fs/promises";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("doctor")
export class DoctorController {
  constructor(
    private readonly doctorService: DoctorService,
    private readonly access: ClinicAccessService,
  ) {}

//   @Post()
//   @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
//   @UseInterceptors(imageUpload("picture", "profiles/doctors"))
//   async create(@Req() req: any, @Body() dto: CreateDoctorDto, @UploadedFile() picture?: Express.Multer.File) {
//     await this.access.assertClinic(req.user, dto.clinic_id);

//     if (picture) dto.photo_url = `/public/assets/profiles/doctors/${picture.filename}`;
//     return this.doctorService.create(dto);
//   }

  @Post("register")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async register(@Req() req: any, @Body() dto: RegisterDoctorDto) {
    await this.access.assertClinic(req.user, dto.clinic_id);
    return this.doctorService.register(dto);
  }

  @Patch("register/:id")
  @Roles(UserRole.CLINIC_ADMIN)
  async updateRegister(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateRegisterDoctorDto,
  ) {
    const clinicId = await this.access.getStaffClinicId({ userId: id, role: UserRole.DOCTOR }) ?? "";
    await this.access.assertClinic(req.user, clinicId);
    return this.doctorService.UpdateRegister(id, dto);
  }

  @Get()
  @Roles(UserRole.SUPER_ADMIN)
  findAll() {
    return this.doctorService.findAll();
  }

  @Get("on-duty/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE)
  async getOnDutyDoctors(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    await this.access.assertClinic(req.user, id);
    return this.doctorService.getOnDutyDoctors(id);
  }

  @Get("me")
  @Roles(UserRole.DOCTOR)
  getMe(@Req() req: any) {
    return this.doctorService.findOneByUSerId(req.user.userId);
  }

  @Get(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE)
  async findOne(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    const result = await this.doctorService.findOne(id);
    await this.access.assertClinic(req.user, result.data.clinic_id);
    return result;
  }

  @Get("user/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE)
  async findOneByUSerId(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    const result = await this.doctorService.findOneByUSerId(id);
    await this.access.assertClinic(req.user, result.data.clinic_id);
    return result;
  }

  @Patch(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR)
  @UseInterceptors(imageUpload("picture", "profiles/doctors"))
  async update(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateDoctorDto,
    @UploadedFile() picture?: Express.Multer.File
  ) {
    try {
      const doctor = (await this.doctorService.findOne(id)).data;
      if (req.user.role === UserRole.DOCTOR && doctor.user_id !== req.user.userId)
        throw new ForbiddenException("You can only manage your own profile");
      await this.access.assertClinic(req.user, doctor.clinic_id);

      if (picture) dto.photo_url = `/public/assets/profiles/doctors/${picture.filename}`;
      return await this.doctorService.update(id, dto);
    } catch (error) {
      if (picture) await unlink(picture.path).catch(() => undefined);
      throw error;
    }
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
  async remove(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    const doctor = (await this.doctorService.findOne(id)).data;
    if (req.user.role === UserRole.DOCTOR && doctor.user_id !== req.user.userId)
      throw new ForbiddenException("You can only manage your own profile");
    await this.access.assertClinic(req.user, doctor.clinic_id);
    return this.doctorService.remove(id);
  }

  // doctors of a clinic with their accounts: staff of that clinic only
  @Get("clinic/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE)
  async getDoctorClinic(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    await this.access.assertClinic(req.user, id);
    return this.doctorService.getDoctorClinic(id);
  }
}
