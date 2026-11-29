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
} from "@nestjs/common";
import { ReceptionService } from "./reception.service.js";
import { CreateReceptionDto } from "./dto/create-reception.dto.js";
import { UpdateReceptionDto } from "./dto/update-reception.dto.js";
import { RegisterReceptionDto } from "./dto/register-reception.dto.js";
import { UpdateRegisterReceptionDto } from "./dto/update-register-reception.dto.js";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { UserRole } from "@/common/enums/role.enum.js";

@Controller("reception")
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReceptionController {
  constructor(private readonly receptionService: ReceptionService) {}

  @Post()
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  create(@Body() createReceptionDto: CreateReceptionDto) {
    return this.receptionService.create(createReceptionDto);
  }

  @Post("register")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  register(@Body() dto: RegisterReceptionDto) {
    return this.receptionService.register(dto);
  }

  @Patch("register/:id")
  @Roles(UserRole.CLINIC_ADMIN, UserRole.SUPER_ADMIN)
  updateRegister(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateRegisterReceptionDto,
  ) {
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
  getOnDutyReception(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.getOnDutyReception(id);
  }

  @Get(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.DOCTOR,
  )
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.findOne(id);
  }

  @Get("user/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
    UserRole.DOCTOR,
  )
  findOneByUSerId(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.findOneByUSerId(id);
  }

  @Patch(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
  )
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateReceptionDto: UpdateReceptionDto,
  ) {
    return this.receptionService.update(id, updateReceptionDto);
  }

  @Delete(":id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.RECEPTION_EMPLOYEE,
  )
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.remove(id);
  }

  @Get("clinic/:id")
  @Roles(
    UserRole.CLINIC_ADMIN,
    UserRole.SUPER_ADMIN,
    UserRole.DOCTOR,
    UserRole.RECEPTION_EMPLOYEE,
  )
  getReceptionClinic(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.getReceptionClinic(id);
  }
}
