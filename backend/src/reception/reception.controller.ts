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
import { ReceptionService } from "./reception.service.js";
import { CreateReceptionDto } from "./dto/create-reception.dto.js";
import { UpdateReceptionDto } from "./dto/update-reception.dto.js";
import { RegisterReceptionDto } from "./dto/register-reception.dto.js";
import { UpdateRegisterReceptionDto } from "./dto/update-register-reception.dto.js";

@Controller("reception")
export class ReceptionController {
  constructor(private readonly receptionService: ReceptionService) {}

  @Post()
  create(@Body() createReceptionDto: CreateReceptionDto) {
    return this.receptionService.create(createReceptionDto);
  }

  @Post("register")
  register(@Body() dto: RegisterReceptionDto) {
    return this.receptionService.register(dto);
  }

  @Patch("register/:id")
  updateRegister(@Param("id", ParseUUIDPipe) id: string, @Body() dto: UpdateRegisterReceptionDto) {
    return this.receptionService.UpdateRegister(id, dto)
  }

  @Get()
  findAll() {
    return this.receptionService.findAll();
  }

  @Get("on-duty/:id")
  getOnDutyReception(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.getOnDutyReception(id);
  }

  @Get(":id")
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.findOne(id);
  }

  @Get("user/:id")
  findOneByUSerId(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.findOneByUSerId(id);
  }

  @Patch(":id")
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateReceptionDto: UpdateReceptionDto,
  ) {
    return this.receptionService.update(id, updateReceptionDto);
  }

  @Delete(":id")
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.remove(id);
  }

  @Get("clinic/:id")
  getReceptionClinic(@Param("id", ParseUUIDPipe) id: string) {
    return this.receptionService.getReceptionClinic(id);
  }
}
