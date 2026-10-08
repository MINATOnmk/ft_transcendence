import { PartialType } from "@nestjs/mapped-types";
import { CreateWHEmployeeDto } from "./create-working-hour-employee.dto.js";

export class UpdateWHEmployeeDto extends PartialType(CreateWHEmployeeDto) {}
