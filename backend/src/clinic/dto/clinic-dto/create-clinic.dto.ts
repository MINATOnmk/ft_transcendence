import { Transform, Type } from "class-transformer";
import {
  ArrayNotEmpty,
  IsArray,
	IsDecimal,
  IsEmpty,
  IsEnum,
  IsLatitude,
  IsLongitude,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from "class-validator";

enum clinicStatus {
  ACTIVE = "active",
  CLOSED = "closed",
}

export class CreateClinicDto {
  @IsNotEmpty()
  @IsString()
  clinic_Admin_id: string;

  @IsString()
  @IsUUID()
  @IsNotEmpty()
  city_id: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  //   @IsNotEmpty()
  //   logo: File;

  @IsEmpty({ message: "logo_url can not be sent, upload a logo instead" })
  logo_url?: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsOptional()
  @Type(() => Number)
  @IsLatitude()
  latitude?: number;

  @IsOptional()
  @Type(() => Number)
  @IsLongitude()
  longitude?: number;

  @Transform(({ value }) => {
    if (typeof value === "string") {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
    return Array.isArray(value) ? value : [];
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsUUID("4", { each: true })
  specialtyIds: string[];

  @IsOptional()
  @IsString()
  website: string;

  @IsNotEmpty()
  @IsEnum(clinicStatus)
  status: clinicStatus;
}
