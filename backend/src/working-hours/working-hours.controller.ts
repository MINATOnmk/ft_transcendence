import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { WorkingHoursService } from "./working-hours.service.js";
import { CreateWorkingHourEmployeeDto } from "./dto/create-working-hour-employee.dto.js";
import { UpdateWorkingHourEmployeeDto } from "./dto/update-working-hour-employee.dto.js";
import { CreateWorkingHourClinicDto } from "./dto/create-working-hour-clinic.dto.js";
import { UpdateWorkingHourClinicDto } from "./dto/update-working-hour-clinic.dto.js";

@Controller("working-hours")
export class WorkingHoursController {
  constructor(private readonly workingHoursService: WorkingHoursService) {}

  @Post()
  createClinic(@Body() createWorkingHourDto: CreateWorkingHourClinicDto) {
    return this.workingHoursService.createClinic(createWorkingHourDto);
  }

  @Get()
  findAllClinic() {
    return this.workingHoursService.findAllClinic();
  }

  @Get(":id")
  findOneClinic(@Param("id") id: string) {
    return this.workingHoursService.findOneClinic(+id);
  }

  @Patch(":id")
  updateClinic(
    @Param("id") id: string,
    @Body() updateWorkingHourDto: UpdateWorkingHourClinicDto,
  ) {
    return this.workingHoursService.updateClinic(+id, updateWorkingHourDto);
  }

  @Delete(":id")
  removeClinic(@Param("id") id: string) {
    return this.workingHoursService.removeClinic(+id);
  }

  @Post()
  createEmployee(@Body() createWorkingHourDto: CreateWorkingHourEmployeeDto) {
    return this.workingHoursService.createEmployee(createWorkingHourDto);
  }

  @Get()
  findAllEmployee() {
    return this.workingHoursService.findAllEmployee();
  }

  @Get(":id")
  findOneEmployee(@Param("id") id: string) {
    return this.workingHoursService.findOneEmployee(+id);
  }

  @Patch(":id")
  updateEmployee(
    @Param("id") id: string,
    @Body() updateWorkingHourDto: UpdateWorkingHourEmployeeDto,
  ) {
    return this.workingHoursService.updateEmployee(+id, updateWorkingHourDto);
  }

  @Delete(":id")
  removeEmployee(@Param("id") id: string) {
    return this.workingHoursService.removeEmployee(+id);
  }
}
