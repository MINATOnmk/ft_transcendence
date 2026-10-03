import { PartialType } from "@nestjs/mapped-types";
import { CreateWorkingHourClinicDto } from "./create-working-hour-clinic.dto.js";

export class UpdateWorkingHourClinicDto extends PartialType(CreateWorkingHourClinicDto) {}
