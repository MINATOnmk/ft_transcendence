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

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("patient")
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @Roles(UserRole.PATIENT)
  @Get("me")
  getMe(@Req() req: any) {
    return this.patientService.findByUserId(req.user.userId);
  }

  @Roles(UserRole.PATIENT)
  @Patch("me")
  updateMe(@Body() dto: CreatePatientDto, @Req() req: any) {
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

  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Get()
  findAll() {
    return this.patientService.findAll();
  }

  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Get("user/:id")
  findByUserIdParam(@Param("id", ParseUUIDPipe) id: string) {
    return this.patientService.findOneByUserId(id);
  }

  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Get(":id")
  findPatientById(@Param("id", ParseUUIDPipe) id: string) {
    return this.patientService.findPatientById(id);
  }

  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Patch(":id")
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: CreatePatientDto,
  ) {
    return this.patientService.updateById(id, dto);
  }

  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.SUPER_ADMIN,
  )
  @Delete(":id")
  async deletePatientById(@Param("id", ParseUUIDPipe) id: string) {
    await this.patientService.deletePatientById(id);
    return { message: "deleted successfully" };
  }
}
