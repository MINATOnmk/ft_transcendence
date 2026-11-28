import { PartialType } from "@nestjs/mapped-types";
import { RegisterReceptionDto } from "./register-reception.dto.js";
import { IsNotEmpty, IsUUID } from "class-validator";

export class UpdateRegisterReceptionDto extends PartialType(
  RegisterReceptionDto,
) {
}
