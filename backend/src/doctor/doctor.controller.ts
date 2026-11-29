import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
} from "@nestjs/common";
import { DoctorService } from "./doctor.service.js";
import { CreateDoctorDto } from "./dto/create-doctor.dto.js";
import { UpdateDoctorDto } from "./dto/update-doctor.dto.js";
import { RegisterDoctorDto } from "./dto/register-doctor.dto.js";
import { get } from "http";
import { UpdateRegisterDoctorDto } from "./dto/update-register-doctor.dto.js";

@Controller("doctor")
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Post()
  create(@Body() createDoctorDto: CreateDoctorDto) {
    return this.doctorService.create(createDoctorDto);
  }

  @Post("register")
  register(@Body() dto: RegisterDoctorDto) {
    return this.doctorService.register(dto);
  }

  @Patch("register/:id")
  updateRegister(@Param("id", ParseUUIDPipe) id: string, @Body() dto: UpdateRegisterDoctorDto) {
    return this.doctorService.UpdateRegister(id, dto)
  }

  @Get()
  findAll() {
    return this.doctorService.findAll();
  }

  @Get("on-duty/:id")
  getOnDutyDoctors(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.getOnDutyDoctors(id);
  }

  @Get(":id")
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.findOne(id);
  }

  @Get("user/:id")
  findOneByUSerId(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.findOneByUSerId(id);
  }

  @Patch(":id")
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateDoctorDto: UpdateDoctorDto,
  ) {
    return this.doctorService.update(id, updateDoctorDto);
  }

  // my method endpoint for doctor profile

  @Get("Profile/:id")
  findProfile(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.findDocProfile(id);
  }

  //------------------------------------------------

  @Delete(":id")
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.remove(id);
  }

  @Get("clinic/:id")
  getDoctorClinic(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorService.getDoctorClinic(id);
  }

}
