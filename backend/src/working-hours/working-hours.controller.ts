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
import { CreateWHEmployeeDto } from "./dto/create-working-hour-employee.dto.js";
import { UpdateWHEmployeeDto } from "./dto/update-working-hour-employee.dto.js";
import { CreateWHClinicDto } from "./dto/create-working-hour-clinic.dto.js";
import { UpdateWHClinicDto } from "./dto/update-working-hour-clinic.dto.js";
import { WorkingHourEmployee } from "./entities/working-hour-employee.entity.js";

@Controller("working-hours")
export class WorkingHoursController {
  constructor(private readonly workingHoursService: WorkingHoursService) {}

  //   * #################################
  @Post("clinic")
  createClinic(@Body() createWorkingHourDto: CreateWHClinicDto) {
    return this.workingHoursService.createWorkingHourClinic(
      createWorkingHourDto,
    );
  }

  @Get("clinic")
  findAllClinic() {
    return this.workingHoursService.findAllWorkingHourClinic();
  }

  @Get("clinic/:id")
  findOneClinic(@Param("id") id: string) {
    return this.workingHoursService.findOneWorkingHourClinic(id);
  }

  @Get("clinic/byClinic/:id")
  findOneByClinic(@Param("id") id: string) {
    return this.workingHoursService.findOneWorkingHourByClinic(id);
  }

  @Patch("clinic/:id")
  updateClinic(
    @Param("id") id: string,
    @Body() updateWorkingHourDto: UpdateWHClinicDto,
  ) {
    return this.workingHoursService.updateWorkingHourClinic(
      id,
      updateWorkingHourDto,
    );
  }

  @Delete("clinic/:id")
  removeClinic(@Param("id") id: string) {
    return this.workingHoursService.removeWorkingHourClinic(id);
  }

<<<<<<< HEAD
  //   * #################################
=======
>>>>>>> e8b1d08bca42142d17b584a2a90199e00a8d569c
  @Post("employee")
  createEmployee(@Body() createWorkingHourDto: CreateWHEmployeeDto) {
    return this.workingHoursService.createWorkingHourEmployee(
      createWorkingHourDto,
    );
  }

  @Get("employee")
  findAllEmployee() {
    return this.workingHoursService.findAllWorkingHourEmployee();
  }

  @Get("employee/:id")
  findOneEmployee(@Param("id") id: string) {
    return this.workingHoursService.findOneWorkingHourEmployee(id);
  }

  @Get("employee/ByEmpoyee/:id")
<<<<<<< HEAD
  findAllByEmployee(@Param("id") id: string): Promise<{
=======
  findAllByEmployee(
    @Param("id") id: string,
  ): Promise<{
>>>>>>> e8b1d08bca42142d17b584a2a90199e00a8d569c
    success: boolean;
    data: WorkingHourEmployee[];
    timestamp: string;
  }> {
    return this.workingHoursService.findAllWorkingHourByEmployee(id);
  }

  @Patch("employee/:id")
  updateEmployee(
    @Param("id") id: string,
    @Body() updateWorkingHourDto: UpdateWHEmployeeDto,
  ) {
    return this.workingHoursService.updateWorkingHourEmployee(
      id,
      updateWorkingHourDto,
    );
  }

  @Delete("employee/:id")
  removeEmployee(@Param("id") id: string) {
    return this.workingHoursService.removeWorkingHourEmployee(id);
  }

  @Get("employee/clinic/:id")
  findAllEmployeeByClinic(@Param("id") id: string) {
    return this.workingHoursService.findAllEmployeeByClinic(id);
  }
}
