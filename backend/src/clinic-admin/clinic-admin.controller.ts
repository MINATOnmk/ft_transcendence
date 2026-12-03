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
  ForbiddenException,
} from "@nestjs/common";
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
import { ClinicAccessService } from "@/common/access/clinic-access.service.js";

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
    private readonly access: ClinicAccessService,
  ) {}

  @Post()
  @Roles(UserRole.SUPER_ADMIN)
  @UseInterceptors(pictureUpload)
  create(
    @Body() dto: CreateClinicAdminDto,
    @UploadedFile() picture?: Express.Multer.File,
  ) {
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
  async findOne(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    const res = await this.clinicAdminService.findOne(id);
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
    await this.access.assertClinic(req.user, res.data.clinic?.id ?? "");
    return res;
  }

  @Patch(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  @UseInterceptors(pictureUpload)
  async update(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateClinicAdminDto,
    @UploadedFile() picture?: Express.Multer.File,
  ) {
    await this.access.assertSelfOrSuper(req.user, id);
    if (picture)
      dto.photo_url = `/public/assets/profiles/clinic-admins/${picture.filename}`;
    return this.clinicAdminService.update(id, dto);
  }

  @Delete(":id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async remove(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    await this.access.assertSelfOrSuper(req.user, id);
    return this.clinicAdminService.remove(id);
  }
}
