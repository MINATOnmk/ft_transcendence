import {
  ArrayNotEmpty,
  IsArray,
  IsDecimal,
  IsEnum,
  IsNotEmpty,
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

  @IsString()
  @IsNotEmpty()
  logo_url: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsDecimal()
  @IsNotEmpty()
  latitude: number;

  @IsDecimal()
  @IsNotEmpty()
  longitude: number;

  @IsArray()
  @ArrayNotEmpty()
  @IsUUID("4", { each: true })
  specialtyIds: string[];

  @IsString()
  @IsNotEmpty()
  website: string;

  @IsNotEmpty()
  @IsEnum(clinicStatus)
  status: clinicStatus;
}
