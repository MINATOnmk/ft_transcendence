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
  Req,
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
import { ClinicAccessService } from "@/common/access/clinic-access.service.js";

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
  constructor(
    private readonly clinicService: ClinicService,
    private readonly access: ClinicAccessService,
  ) {}

  @Post()
  @Roles(UserRole.CLINIC_ADMIN)
  @UseInterceptors(logoUpload)
  async create(
    @Req() req: any,
    @Body() dto: CreateClinicDto,
    @UploadedFile() logo?: Express.Multer.File,
  ) {
    await this.access.assertSelfOrSuper(req.user, dto.clinic_Admin_id);
    if (logo) dto.logo_url = `/public/assets/logos/${logo.filename}`;
    return this.clinicService.create(dto);
  }

  @Get()
  @Roles(UserRole.SUPER_ADMIN)
  findAll() {
    return this.clinicService.findAll();
  }

  @Get("pagination")
  @Roles(UserRole.SUPER_ADMIN)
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
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.clinicService.findOne(id);
  }

  @Get("byAdmin/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async findOneByAdminId(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    await this.access.assertSelfOrSuper(req.user, id);
    return this.clinicService.findOneByAdminId(id);
  }

  @Patch(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  @UseInterceptors(logoUpload)
  async update(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateClinicDto,
    @UploadedFile() logo?: Express.Multer.File,
  ) {
    await this.access.assertClinic(req.user, id);
    if (dto.clinic_Admin_id)
      await this.access.assertSelfOrSuper(req.user, dto.clinic_Admin_id);
    if (logo) dto.logo_url = `/public/assets/logos/${logo.filename}`;
    return this.clinicService.update(id, dto);
  }

  @Delete(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async remove(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    await this.access.assertClinic(req.user, id);
    return this.clinicService.remove(id);
  }
}
