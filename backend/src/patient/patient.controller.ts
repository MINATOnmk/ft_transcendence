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
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "path";
import { randomUUID } from "crypto";
import { PatientService } from "./patient.service.js";
import { CreatePatientDto } from "./dto/update-patient.dto.js";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "../auth/guards/roles.guard.js";
import { Roles } from "../common/decorators/roles.decorator.js";
import { UserRole } from "../common/enums/role.enum.js";

const avatarUpload = FileInterceptor("picture", {
  storage: diskStorage({
    destination: "./public/assets/profiles/patients",
    filename: (_req, file, cb) =>
      cb(null, `${randomUUID()}${extname(file.originalname)}`),
  }),
  fileFilter: (_req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
  limits: { fileSize: 5 * 1024 * 1024 },
});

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
  @UseInterceptors(avatarUpload)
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
