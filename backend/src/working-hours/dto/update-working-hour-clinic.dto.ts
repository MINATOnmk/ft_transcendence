import { PartialType } from "@nestjs/mapped-types";
import { CreateWHClinicDto } from "./create-working-hour-clinic.dto.js";

export class UpdateWHClinicDto extends PartialType(CreateWHClinicDto) {}
