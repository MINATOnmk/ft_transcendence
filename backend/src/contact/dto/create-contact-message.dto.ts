import { Transform } from "class-transformer";
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  ValidateIf,
} from "class-validator";
import { IsPersonName, IsPhone } from "@/common/validation-rules.js";
import { ContactType, ReportCategory } from "../entities/contact-message.entity.js";

// remove spaces at the start and end of a string
function trimValue({ value }: { value: any }) {
  if (typeof value === "string") {
    return value.trim();
  }
  return value;
}

// trim the email and make it lowercase
function cleanEmail({ value }: { value: any }) {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  }
  return value;
}

// an empty phone field means "no phone"
function cleanPhone({ value }: { value: any }) {
  if (typeof value === "string" && value.trim() !== "") {
    return value.trim();
  }
  return undefined;
}

export class CreateContactMessageDto {
  @IsEnum(ContactType)
  type: ContactType;

  @Transform(trimValue)
  @IsString()
  @IsPersonName()
  first_name: string;

  @Transform(trimValue)
  @IsString()
  @IsPersonName()
  last_name: string;

  @Transform(cleanEmail)
  @IsEmail()
  @MaxLength(254)
  email: string;

  @Transform(cleanPhone)
  @IsOptional()
  @IsString()
  @IsPhone()
  phone?: string;

  // category is required only when the type is "report"
  @ValidateIf((dto) => dto.type === ContactType.REPORT)
  @IsEnum(ReportCategory)
  category?: ReportCategory;

  @Transform(trimValue)
  @IsString()
  @MinLength(10, { message: "message must be at least 10 characters" })
  @MaxLength(2000, { message: "message is too long (max 2000 characters)" })
  message: string;
}
