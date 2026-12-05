import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { PatientService } from "./patient.service.js";
import { CreatePatientDto } from "./dto/create-patient.dto.js";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "../auth/guards/roles.guard.js";
import { Roles } from "../common/decorators/roles.decorator.js";
import { UserRole } from "../common/enums/role.enum.js";
import { imageUpload } from "@/common/upload/image-upload.js";
import { ClinicAccessService, type AuthUser } from "../common/access/clinic-access.service.js";

type AuthRequest = { user: AuthUser };

const STAFF = [
  UserRole.CLINIC_ADMIN,
  UserRole.DOCTOR,
  UserRole.RECEPTION_EMPLOYEE,
  UserRole.SUPER_ADMIN,
];

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("patient")
export class PatientController {
  constructor(
    private readonly patientService: PatientService,
    private readonly access: ClinicAccessService,
  ) {}

  @Roles(UserRole.PATIENT)
  @Get("me")
  getMe(@Req() req: AuthRequest) {
    return this.patientService.findByUserId(req.user.userId);
  }

  @Roles(UserRole.PATIENT)
  @Patch("me")
  updateMe(@Body() dto: CreatePatientDto, @Req() req: AuthRequest) {
    return this.patientService.updateByUserId(req.user.userId, dto);
  }

  @Roles(UserRole.PATIENT)
  @Patch("me/avatar")
  @UseInterceptors(imageUpload("picture", "profiles/patients"))
  updateAvatar(@UploadedFile() picture: Express.Multer.File, @Req() req: any) {
    if (!picture) throw new BadRequestException("Please upload an image");
    return this.patientService.updateAvatar(
      req.user.userId,
      `/public/assets/profiles/patients/${picture.filename}`,
    );
  }

  // patient deletes their own account (declared before ":id" so "me" isn't parsed as a UUID)
  @Roles(UserRole.PATIENT)
  @Delete("me")
  async deleteMe(@Req() req: AuthRequest) {
    await this.patientService.deleteByUserId(req.user.userId);
    return { message: "deleted successfully" };
  }

  // lists every patient of the platform, so it can't be scoped to one clinic: super admin only
  @Roles(UserRole.SUPER_ADMIN)
  @Get()
  findAll() {
    return this.patientService.findAll();
  }

  // The routes below only work on patients who have a booking in the caller's clinic
  // (see ClinicAccessService.assertCanAccessPatient). Super admin can reach any patient.

  @Roles(...STAFF)
  @Get("user/:id")
  async findByUserIdParam(@Param("id", ParseUUIDPipe) id: string, @Req() req: AuthRequest) {
    const result = await this.patientService.findOneByUserId(id);
    await this.access.assertCanAccessPatient(req.user, result.data.id);
    return result;
  }

  @Roles(...STAFF)
  @Get(":id")
  async findPatientById(@Param("id", ParseUUIDPipe) id: string, @Req() req: AuthRequest) {
    await this.access.assertCanAccessPatient(req.user, id);
    return this.patientService.findPatientById(id);
  }

  @Roles(...STAFF)
  @Patch(":id")
  async update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: CreatePatientDto,
    @Req() req: AuthRequest,
  ) {
    await this.access.assertCanAccessPatient(req.user, id);
    return this.patientService.updateById(id, dto);
  }

  // deleting a patient deletes their whole user account: super admin only
  @Roles(UserRole.SUPER_ADMIN)
  @Delete(":id")
  async deletePatientById(@Param("id", ParseUUIDPipe) id: string) {
    await this.patientService.deletePatientById(id); 
    return { message: "deleted successfully" };
  }
}
