import { IsEnum } from "class-validator";
import { ContactStatus } from "../entities/contact-message.entity.js";

export class UpdateContactStatusDto {
  @IsEnum(ContactStatus)
  status: ContactStatus;
}
