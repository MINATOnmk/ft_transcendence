import { Roles } from "@/common/decorators/roles.decorator.js";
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
import { ReceptionService } from "./reception.service.js";
import { CreateReceptionDto } from "./dto/create-reception.dto.js";
import { UpdateReceptionDto } from "./dto/update-reception.dto.js";
import { RegisterReceptionDto } from "./dto/register-reception.dto.js";
import { UpdateRegisterReceptionDto } from "./dto/update-register-reception.dto.js";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { ClinicAccessService } from "@/common/access/clinic-access.service.js";
import { imageUpload } from "@/common/upload/image-upload.js";
import { unlink } from "fs/promises";

@Controller("reception")
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReceptionController {
  constructor(
    private readonly receptionService: ReceptionService,
    private readonly access: ClinicAccessService,
  ) {}

//   @Post()
//   @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
//   @UseInterceptors(imageUpload("picture", "profiles/receptions"))
//   async create(
//     @Req() req: any,
//     @Body() dto: CreateReceptionDto,
//     @UploadedFile() picture?: Express.Multer.File
//   ) {
//     await this.access.assertClinic(req.user, dto.clinic_id);
//     if (picture) dto.photo_url = `/public/assets/profiles/receptions/${picture.filename}`;
//     return this.receptionService.create(dto);
//   }

  @Post("register")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async register(@Req() req: any, @Body() dto: RegisterReceptionDto) {
    await this.access.assertClinic(req.user, dto.clinic_id);
    return this.receptionService.register(dto);
  }

  @Patch("register/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async updateRegister(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateRegisterReceptionDto,
  ) {
    const clinicId = await this.access.getStaffClinicId({ userId: id, role: UserRole.RECEPTION_EMPLOYEE }) ?? "";
    await this.access.assertClinic(req.user, clinicId);
    return this.receptionService.UpdateRegister(id, dto);
  }

  @Get()
  @Roles(UserRole.SUPER_ADMIN)
  findAll() {
    return this.receptionService.findAll();
  }

  @Get("on-duty/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async getOnDutyReception(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    await this.access.assertClinic(req.user, id);
    return this.receptionService.getOnDutyReception(id);
  }

  @Get("me")
  @Roles(UserRole.RECEPTION_EMPLOYEE)
  getMe(@Req() req: any) {
    return this.receptionService.findOneByUSerId(req.user.userId);
  }

  @Get(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.DOCTOR,
  )
  async findOne(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    const res = await this.receptionService.findOne(id);
    await this.access.assertClinic(req.user, res.data.clinic_id);
    return res;
  }

  @Get("user/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.DOCTOR,
  )
  async findOneByUSerId(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    const res = await this.receptionService.findOneByUSerId(id);
    await this.access.assertClinic(req.user, res.data.clinic_id);
    return res;
  }

  @Patch(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
  )
  @UseInterceptors(imageUpload("picture", "profiles/receptions"))
  async update(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateReceptionDto,
    @UploadedFile() picture?: Express.Multer.File
  ) {
    try {
      const reception = (await this.receptionService.findOne(id)).data;
      if (
        req.user.role === UserRole.RECEPTION_EMPLOYEE &&
        reception.user_id !== req.user.userId
      )
        throw new ForbiddenException("You can only manage your own profile");
      await this.access.assertClinic(req.user, reception.clinic_id);

      if (picture) dto.photo_url = `/public/assets/profiles/receptions/${picture.filename}`;
      return await this.receptionService.update(id, dto);
    } catch (error) {
      if (picture) await unlink(picture.path).catch(() => undefined);
      throw error;
    }
  }

  @Delete(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async remove(@Req() req: any, @Param("id", ParseUUIDPipe) id: string) {
    const reception = (await this.receptionService.findOne(id)).data;
    if (
      req.user.role === UserRole.RECEPTION_EMPLOYEE &&
      reception.user_id !== req.user.userId
    )
      throw new ForbiddenException("You can only manage your own profile");
    await this.access.assertClinic(req.user, reception.clinic_id);
    return this.receptionService.remove(id);
  }

  @Get("clinic/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async getReceptionClinic(
    @Req() req: any,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    await this.access.assertClinic(req.user, id);
    return this.receptionService.getReceptionClinic(id);
  }
}
