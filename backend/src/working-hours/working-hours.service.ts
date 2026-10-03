import { Injectable } from "@nestjs/common";
import { CreateWorkingHourEmployeeDto } from "./dto/create-working-hour-employee.dto.js";
import { UpdateWorkingHourEmployeeDto } from "./dto/update-working-hour-employee.dto.js";
import { CreateWorkingHourClinicDto } from "./dto/create-working-hour-clinic.dto.js";
import { UpdateWorkingHourClinicDto } from "./dto/update-working-hour-clinic.dto.js";

@Injectable()
export class WorkingHoursService {
  createEmployee(createWorkingHourDto: CreateWorkingHourEmployeeDto) {
    console.log(createWorkingHourDto);
    return "This action adds a new workingHour";
  }

  findAllEmployee() {
    return `This action returns all workingHours`;
  }

  findOneEmployee(id: number) {
    return `This action returns a #${id} workingHour`;
  }

  updateEmployee(id: number, updateWorkingHourDto: UpdateWorkingHourEmployeeDto) {
    console.log(updateWorkingHourDto);

    return `This action updates a #${id} workingHour`;
  }

  removeEmployee(id: number) {
    return `This action removes a #${id} workingHour`;
  }

  createClinic(createWorkingHourDto: CreateWorkingHourClinicDto) {
    console.log(createWorkingHourDto);
    
    return "This action adds a new workingHour";
  }

  findAllClinic() {
    return `This action returns all workingHours`;
  }

  findOneClinic(id: number) {
    return `This action returns a #${id} workingHour`;
  }

  updateClinic(id: number, updateWorkingHourDto: UpdateWorkingHourClinicDto) {
    console.log(updateWorkingHourDto);

    return `This action updates a #${id} workingHour`;
  }

  removeClinic(id: number) {
    return `This action removes a #${id} workingHour`;
  }
}
