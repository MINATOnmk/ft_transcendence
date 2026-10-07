import { IsDecimal, IsEnum, IsNotEmpty, IsString } from "class-validator";

enum clinicStatus {
  ACTIVE = "active",
  CLOSED = "closed",
};

export class CreateClinicDto {
  @IsNotEmpty()
  @IsString()
  Clinic_Admin_id: string;

//   @IsString()
//   @IsNotEmpty()
//   branch_id: string;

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
  city: string;

  @IsString()
  @IsNotEmpty()
  address: string;

//   @IsDecimal()
// //   @IsNotEmpty()
//   latitude: number;

//   @IsDecimal()
// //   @IsNotEmpty()
//   longitude: number;

  @IsString()
  @IsNotEmpty()
  website: string;

  @IsNotEmpty()
  @IsEnum(clinicStatus)
  status: clinicStatus;
}
