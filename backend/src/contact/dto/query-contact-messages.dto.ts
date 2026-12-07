import { IsEnum, IsOptional } from "class-validator";
import { PaginationDto } from "@/common/dtos/pagination.dto.js";
import { ContactStatus, ContactType } from "../entities/contact-message.entity.js";

export class QueryContactMessagesDto extends PaginationDto {
  @IsOptional()
  @IsEnum(ContactType)
  type?: ContactType;

  @IsOptional()
  @IsEnum(ContactStatus)
  status?: ContactStatus;
}
