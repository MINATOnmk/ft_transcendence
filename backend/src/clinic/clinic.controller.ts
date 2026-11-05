import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { ClinicService } from "./clinic.service.js";
import { CreateClinicDto } from "./dto/clinic-dto/create-clinic.dto.js";
import { UpdateClinicDto } from "./dto/clinic-dto/update-clinic.dto.js";
import { CreateCitiesDto } from "./dto/cities-dto/create-cities.dto.js";
import { UpdateCitiesDto } from "./dto/cities-dto/update-cities.dto.js";
import { CitiesService } from "./cities.service.js";

@Controller("clinic")
export class ClinicController {
  constructor(
    private readonly clinicService: ClinicService,
    private readonly citiesService: CitiesService,
  ) {}

  @Post()
  create(@Body() createClinicDto: CreateClinicDto) {
    return this.clinicService.create(createClinicDto);
  }

  @Get()
  findAll() {
    return this.clinicService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.clinicService.findOne(id);
  }

  @Get("byAdmin/:id")
  findOneByAdminId(@Param("id") id: string) {
    return this.clinicService.findOneByAdminId(id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateClinicDto: UpdateClinicDto) {
    return this.clinicService.update(id, updateClinicDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.clinicService.remove(id);
  }
}
