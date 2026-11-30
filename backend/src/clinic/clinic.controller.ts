import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  Query,
  ParseUUIDPipe,
  UseGuards,
} from "@nestjs/common";
import { ClinicService } from "./clinic.service.js";
import { CreateClinicDto } from "./dto/clinic-dto/create-clinic.dto.js";
import { UpdateClinicDto } from "./dto/clinic-dto/update-clinic.dto.js";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "path";
import { randomUUID } from "crypto";
import { PaginationDto } from "@/common/dtos/pagination.dto.js";
import { Clinic } from "./entities/clinic.entity.js";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { Roles } from "@/common/decorators/roles.decorator.js";
import { UserRole } from "@/common/enums/role.enum.js";

const logoUpload = FileInterceptor("logo", {
  storage: diskStorage({
    destination: "./public/assets/logos",
    filename: (_req, file, cb) =>
      cb(null, `${randomUUID()}${extname(file.originalname)}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
});

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("clinic")
export class ClinicController {
  constructor(private readonly clinicService: ClinicService) {}

  @Post()
  @Roles(UserRole.CLINIC_ADMIN)
  @UseInterceptors(logoUpload)
  create(
    @Body() dto: CreateClinicDto,
    @UploadedFile() logo?: Express.Multer.File,
  ) {
    if (logo) dto.logo_url = `/public/assets/logos/${logo.filename}`;

    console.log(dto);
    return this.clinicService.create(dto);
  }

  @Get()
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  findAll() {
    return this.clinicService.findAll();
  }

  @Get("pagination")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  findWhitPagination(@Query() dto: PaginationDto): Promise<Clinic[]> {
    return this.clinicService.findWhitPagination(dto);
  }

  @Get(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.PATIENT,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  findOne(@Param("id") id: string) {
    return this.clinicService.findOne(id);
  }

  @Get("byAdmin/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  findOneByAdminId(@Param("id") id: string) {
    return this.clinicService.findOneByAdminId(id);
  }

  @Patch(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  @UseInterceptors(logoUpload)
  update(
    @Param("id") id: string,
    @Body() dto: UpdateClinicDto,
    @UploadedFile() logo?: Express.Multer.File,
  ) {
    if (logo) dto.logo_url = `/public/assets/logos/${logo.filename}`;
    return this.clinicService.update(id, dto);
  }

  @Delete(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  remove(@Param("id") id: string) {
    return this.clinicService.remove(id);
  }
}
