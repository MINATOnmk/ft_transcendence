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
} from "@nestjs/common";
import { ClinicAdminService } from "./clinic-admin.service.js";
import { CreateClinicAdminDto } from "./dto/create-clinic-admin.dto.js";
import { UpdateClinicAdminDto } from "./dto/update-clinic-admin.dto.js";
import { RegisterClinicAdminDto } from "./dto/register-clinic-admin.dto.js";
import { PaginationDto } from "../common/dtos/pagination.dto.js";

@Controller("clinic-admin")
export class ClinicAdminController {
  constructor(private readonly clinicAdminService: ClinicAdminService) {}

  @Post()
  create(@Body() createClinicAdminDto: CreateClinicAdminDto) {
    return this.clinicAdminService.create(createClinicAdminDto);
  }

  @Post("register")
  register(@Body() dto: RegisterClinicAdminDto) {
    return this.clinicAdminService.register(dto);
  }

  @Get()
  findAll() {
    return this.clinicAdminService.findAll();
  }

  @Get("pagination")
  findWhitPagination(@Query() dto : PaginationDto) {
    return this.clinicAdminService.findWhitPagination(dto);
  }

  @Get(":id")
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.clinicAdminService.findOne(id);
  }

  @Get("user/:id")
  findOneByUserId(@Param("id", ParseUUIDPipe) id: string) {
    return this.clinicAdminService.findOneByUserId(id);
  }

  @Patch(":id")
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateClinicAdminDto: UpdateClinicAdminDto,
  ) {
    return this.clinicAdminService.update(id, updateClinicAdminDto);
  }

  @Delete(":id")
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.clinicAdminService.remove(id);
  }
}
