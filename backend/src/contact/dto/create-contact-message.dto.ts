import { Transform } from "class-transformer";
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";
import { IsPersonName, IsPhone } from "@/common/validation-rules.js";
import { ContactType } from "../entities/contact-message.entity.js";

function trimValue({ value }: { value: any }) {
  if (typeof value === "string") {
    return value.trim();
  }
  return value;
}

function cleanEmail({ value }: { value: any }) {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  }
  return value;
}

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
  first_name: string;

  @Transform(trimValue)
  @IsString()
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

  @Transform(trimValue)
  @IsString()
  @MinLength(10, { message: "message must be at least 10 characters" })
  @MaxLength(2000, { message: "message is too long (max 2000 characters)" })
  message: string;
}
