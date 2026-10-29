import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from "@nestjs/common";
import { CitiesService } from "./cities.service.js";
import { UpdateCitiesDto } from "./dto/cities-dto/update-cities.dto.js";
import { CreateCitiesDto } from "./dto/cities-dto/create-cities.dto.js";

@Controller("cities")
export class CitiesController {
  constructor(private readonly citiesService: CitiesService) {}

  @Get()
  findAll() {
    return this.citiesService.findAll();
  }

  @Get(":id")
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.citiesService.findOne(id);
  }

  @Get("name/:name")
  findOneByName(@Param("name") id: string) {
    return this.citiesService.findOneByName(id);
  }

  @Post()
  create(@Body() dto: CreateCitiesDto) {
    return this.citiesService.create(dto);
  }

  @Patch(":id")
  update(@Param("id", ParseUUIDPipe) id: string, @Body() dto: UpdateCitiesDto) {
    return this.citiesService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.citiesService.remove(id);
  }
}
