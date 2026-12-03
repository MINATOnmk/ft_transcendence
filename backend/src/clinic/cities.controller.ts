import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { CitiesService } from "./cities.service.js";
import { UpdateCitiesDto } from "./dto/cities-dto/update-cities.dto.js";
import { CreateCitiesDto } from "./dto/cities-dto/create-cities.dto.js";
import { JwtAuthGuard } from "@/auth/guards/jwt-auth.guard.js";
import { RolesGuard } from "@/auth/guards/roles.guard.js";
import { Roles } from "@/common/decorators/roles.decorator.js";
import { UserRole } from "@/common/enums/role.enum.js";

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
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  create(@Body() dto: CreateCitiesDto) {
    return this.citiesService.create(dto);
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  update(@Param("id", ParseUUIDPipe) id: string, @Body() dto: UpdateCitiesDto) {
    return this.citiesService.update(id, dto);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.citiesService.remove(id);
  }
}
