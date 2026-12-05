import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  Query,
  ParseUUIDPipe,
} from "@nestjs/common";
import { ResultsService } from "./results.service.js";
import { CreateResultDto } from "./dto/create-result.dto.js";
import { UpdateResultDto } from "./dto/update-result.dto.js";
import { FilterResultDto } from "./dto/filter-result.dto.js";
import { RolesGuard } from "../auth/guards/roles.guard.js";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard.js";
import { UserRole } from "@/common/enums/role.enum.js";
import { Roles } from "@/common/decorators/roles.decorator.js";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("results")
export class ResultsController {
  constructor(private readonly resultsService: ResultsService) {}

  @Post()
  @Roles(UserRole.DOCTOR)
  create(
    @Body() createResultDto: CreateResultDto,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.resultsService.create(createResultDto, req.user);
  }

  @Get()
  findAll(
    @Query() filter: FilterResultDto,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.resultsService.findAll(filter, req.user);
  }

  @Get(":id")
  findOne(
    @Param("id", ParseUUIDPipe) id: string,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.resultsService.findOne(id, req.user);
  }

  @Patch(":id")
  @Roles(UserRole.DOCTOR)
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateResultDto: UpdateResultDto,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.resultsService.update(id, updateResultDto, req.user);
  }

  @Delete(":id")
  @Roles(UserRole.DOCTOR, UserRole.SUPER_ADMIN)
  remove(
    @Param("id", ParseUUIDPipe) id: string,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.resultsService.remove(id, req.user);
  }
}
