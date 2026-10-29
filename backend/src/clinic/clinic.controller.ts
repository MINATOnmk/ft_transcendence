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

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateClinicDto: UpdateClinicDto) {
    return this.clinicService.update(id, updateClinicDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.clinicService.remove(id);
  }

  // * #################################

  @Post('cities')
  createCity(@Body() createCitiesDto: CreateCitiesDto) {
    return this.citiesService.create(createCitiesDto);
  }

  @Get('cities')
  findAllCity() {
    return this.citiesService.findAll();
  }

  @Get("cities/:id")
  findOneCity(@Param("id") id: string) {
    return this.citiesService.findOne(id);
  }

  @Get("cities/:name")
  findOneCityByName(@Param("name") name: string) {
    return this.citiesService.findOneByName(name);
  }

  @Patch("cities/:id")
  updateCity(
    @Param("id") id: string,
    @Body() updateCitiesDto: UpdateCitiesDto,
  ) {
    return this.citiesService.update(id, updateCitiesDto);
  }

  @Delete("cities/:id")
  removeCity(@Param("id") id: string) {
    return this.citiesService.remove(id);
  }

  @Delete("cities/:name")
  removeCityByname(@Param("name") name: string) {
    return this.citiesService.remove(name);
  }
}
