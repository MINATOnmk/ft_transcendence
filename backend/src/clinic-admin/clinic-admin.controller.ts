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
import { ClinicAdminService } from "./clinic-admin.service.js";
import { CreateClinicAdminDto } from "./dto/create-clinic-admin.dto.js";
import { UpdateClinicAdminDto } from "./dto/update-clinic-admin.dto.js";
import { RegisterClinicAdminDto } from "./dto/register-clinic-admin.dto.js";
import { PaginationDto } from "../common/dtos/pagination.dto.js";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { Roles } from "@/common/decorators/roles.decorator.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { ClinicAccessService } from "@/common/access/clinic-access.service.js";
import { imageUpload } from "@/common/upload/image-upload.js";
import { unlink } from "fs/promises";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("clinic-admin")
export class ClinicAdminController {
  constructor(
    private readonly clinicAdminService: ClinicAdminService,
    private readonly access: ClinicAccessService,
  ) {}

  @Post()
  @Roles(UserRole.SUPER_ADMIN)
  @UseInterceptors(imageUpload("picture", "profiles/clinic-admins"))
  async create(
    @Body() dto: CreateClinicAdminDto,
    @UploadedFile() picture?: Express.Multer.File,
  ) {
    try {
      if (picture)
        dto.photo_url = `/public/assets/profiles/clinic-admins/${picture.filename}`;
      return await this.clinicAdminService.create(dto);
    } catch (error) {
      if (picture) await unlink(picture.path).catch(() => undefined);
      throw error;
    }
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

  @Get("me")
  @Roles(UserRole.CLINIC_ADMIN)
  getMe(@Req() req: any) {
    return this.clinicAdminService.findOneByUserId(req.user.userId);
  }

  @Get(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async findOne(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    const res = await this.clinicAdminService.findOne(id);
    if (res.data.user_id !== req.user.userId)
        await this.access.assertClinic(req.user, res.data.clinic?.id ?? "");
    return res;
  }

  @Get("user/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async findOneByUserId(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    const res = await this.clinicAdminService.findOneByUserId(id);
    if (res.data.user_id !== req.user.userId)
        await this.access.assertClinic(req.user, res.data.clinic?.id ?? "");
    return res;
  }

  @Patch(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  @UseInterceptors(imageUpload("picture", "profiles/clinic-admins"))
  async update(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateClinicAdminDto,
    @UploadedFile() picture?: Express.Multer.File,
  ) {
    try {
      await this.access.assertSelfOrSuper(req.user, id);
      if (picture)
        dto.photo_url = `/public/assets/profiles/clinic-admins/${picture.filename}`;
      return await this.clinicAdminService.update(id, dto);
    } catch (error) {
      if (picture) await unlink(picture.path).catch(() => undefined);
      throw error;
    }
  }

  @Delete(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async remove(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    await this.access.assertSelfOrSuper(req.user, id);
    return this.clinicAdminService.remove(id);
  }
}
