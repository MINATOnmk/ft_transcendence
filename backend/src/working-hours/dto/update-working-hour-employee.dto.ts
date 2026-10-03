import { PartialType } from "@nestjs/mapped-types";
import { CreateWorkingHourEmployeeDto } from "./create-working-hour-employee.dto.js";

export class UpdateWorkingHourEmployeeDto extends PartialType(CreateWorkingHourEmployeeDto) {}
