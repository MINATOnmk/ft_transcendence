import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  Query,
  UseInterceptors,
  UploadedFile,
  UseGuards,
  Req,
} from "@nestjs/common";
import type { Request } from "express";
import { DataSource } from "typeorm";
import { ClinicAdminService } from "./clinic-admin.service.js";
import { CreateClinicAdminDto } from "./dto/create-clinic-admin.dto.js";
import { UpdateClinicAdminDto } from "./dto/update-clinic-admin.dto.js";
import { RegisterClinicAdminDto } from "./dto/register-clinic-admin.dto.js";
import { PaginationDto } from "../common/dtos/pagination.dto.js";
import { diskStorage } from "multer";
import { extname } from "path";
import { randomUUID } from "crypto";
import { FileInterceptor } from "@nestjs/platform-express";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { Roles } from "@/common/decorators/roles.decorator.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { ClinicAdmin } from "./entities/clinic-admin.entity.js";
import { checkClinicId, checkUserId } from "@/common/utils/check-access.js";

const pictureUpload = FileInterceptor("picture", {
  storage: diskStorage({
    destination: "./public/assets/profiles/clinic-admins",
    filename: (_req, file, cb) =>
      cb(null, `${randomUUID()}${extname(file.originalname)}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
});

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("clinic-admin")
export class ClinicAdminController {
  constructor(
    private readonly clinicAdminService: ClinicAdminService,
    private readonly dataSource: DataSource,
  ) {}

  private async checkCanSeeAdmin(req: Request, admin: ClinicAdmin) {
    const user = req.user as { role: UserRole };

    if (user.role === UserRole.CLINIC_ADMIN) {
      checkUserId(req, admin.user_id);
    } else {
      await checkClinicId(req, this.dataSource, admin.clinic?.id ?? "");
    }
  }

  @Post()
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  @UseInterceptors(pictureUpload)
  create(
    @Req() req: Request,
    @Body() dto: CreateClinicAdminDto,
    @UploadedFile() picture?: Express.Multer.File,
  ) {
    checkUserId(req, dto.user_id);

    if (picture)
      dto.photo_url = `/public/assets/profiles/clinic-admins/${picture.filename}`;
    return this.clinicAdminService.create(dto);
  }

  @Post("register")
  @Roles(UserRole.SUPER_ADMIN)
  register(@Body() dto: RegisterClinicAdminDto) {
    return this.clinicAdminService.register(dto);
  }

  @Get()
  @Roles(UserRole.SUPER_ADMIN)
  findAll() {
    return this.clinicAdminService.findAll();
  }

  @Get("pagination")
  @Roles(UserRole.SUPER_ADMIN)
  findWhitPagination(@Query() dto: PaginationDto) {
    return this.clinicAdminService.findWhitPagination(dto);
  }

  @Get(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async findOne(@Req() req: Request, @Param("id", ParseUUIDPipe) id: string) {
    const result = await this.clinicAdminService.findOne(id);
    await this.checkCanSeeAdmin(req, result.data);
    return result;
  }

  @Get("user/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async findOneByUserId(
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    const result = await this.clinicAdminService.findOneByUserId(id);
    await this.checkCanSeeAdmin(req, result.data);
    return result;
  }

  @Patch(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  @UseInterceptors(pictureUpload)
  async update(
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateClinicAdminDto,
    @UploadedFile() picture?: Express.Multer.File,
  ) {
    const { data: admin } = await this.clinicAdminService.findOne(id);
    checkUserId(req, admin.user_id);

    if (picture)
      dto.photo_url = `/public/assets/profiles/clinic-admins/${picture.filename}`;
    return this.clinicAdminService.update(id, dto);
  }

  @Delete(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async remove(@Req() req: Request, @Param("id", ParseUUIDPipe) id: string) {
    const { data: admin } = await this.clinicAdminService.findOne(id);
    checkUserId(req, admin.user_id);

    return this.clinicAdminService.remove(id);
  }
}
