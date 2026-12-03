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
} from "@nestjs/common";
import type { Request } from "express";
import { DataSource } from "typeorm";
import { ReceptionService } from "./reception.service.js";
import { CreateReceptionDto } from "./dto/create-reception.dto.js";
import { UpdateReceptionDto } from "./dto/update-reception.dto.js";
import { RegisterReceptionDto } from "./dto/register-reception.dto.js";
import { UpdateRegisterReceptionDto } from "./dto/update-register-reception.dto.js";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { Reception } from "./entities/reception.entity.js";
import { checkClinicId, checkUserId } from "@/common/utils/check-access.js";
import { Clinic } from "@/clinic/entities/clinic.entity.js";

@Controller("reception")
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReceptionController {
  constructor(
    private readonly receptionService: ReceptionService,
    private readonly dataSource: DataSource,
  ) {}

  private async checkCanEditReception(req: Request, reception: Reception) {
    const user = req.user as { role: UserRole };

    if (user.role === UserRole.RECEPTION_EMPLOYEE) {
      checkUserId(req, reception.user_id);
    } else {
      await checkClinicId(req, this.dataSource, reception.clinic_id);
    }
  }

  @Post()
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async create(
    @Req() req: Request,
    @Body() createReceptionDto: CreateReceptionDto,
  ) {
    await checkClinicId(req, this.dataSource, createReceptionDto.clinic_id);
    return this.receptionService.create(createReceptionDto);
  }

  @Post("register")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async register(@Req() req: Request, @Body() dto: RegisterReceptionDto) {
    await checkClinicId(req, this.dataSource, dto.clinic_id);
    return this.receptionService.register(dto);
  }

  @Patch("register/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  async updateRegister(
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateRegisterReceptionDto,
  ) {
    const user = req.user as {
      userId: string;
      email: string;
      role: UserRole;
    };
    const clinic = await this.dataSource.getRepository(Clinic).findOne({
      where: { created_by: { user_id: user.userId } },
    });
    await checkClinicId(req, this.dataSource, clinic?.id ?? "");
    return this.receptionService.UpdateRegister(id, dto);
  }

  @Get()
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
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
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    await checkClinicId(req, this.dataSource, id);
    return this.receptionService.getOnDutyReception(id);
  }

  @Get(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.DOCTOR,
  )
  async findOne(@Req() req: Request, @Param("id", ParseUUIDPipe) id: string) {
    const result = (await this.receptionService.findOne(id));
    await checkClinicId(req, this.dataSource, result.data.clinic_id);
    return result;
  }

  @Get("user/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.DOCTOR,
  )
  async findOneByUSerId(
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    const result = (await this.receptionService.findOneByUSerId(id)).data;
    await checkClinicId(req, this.dataSource, result.clinic_id);
    return result;
  }

  @Patch(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async update(
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateReceptionDto: UpdateReceptionDto,
  ) {
    const { data: reception } = await this.receptionService.findOne(id);
    await this.checkCanEditReception(req, reception);
    return this.receptionService.update(id, updateReceptionDto);
  }

  @Delete(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
  )
  async remove(@Req() req: Request, @Param("id", ParseUUIDPipe) id: string) {
    const { data: reception } = await this.receptionService.findOne(id);
    await this.checkCanEditReception(req, reception);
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
    @Req() req: Request,
    @Param("id", ParseUUIDPipe) id: string,
  ) {
    await checkClinicId(req, this.dataSource, id);
    return this.receptionService.getReceptionClinic(id);
  }
}
