import { IsBoolean, IsEmpty, IsNotEmpty, IsString, IsUUID } from "class-validator";

export class CreateDoctorDto {
  @IsNotEmpty()
  @IsUUID()
  user_id: string;

  @IsNotEmpty()
  @IsUUID()
  specialty_id: string;

  @IsNotEmpty()
  @IsUUID()
  clinic_id: string;

  @IsNotEmpty()
  @IsString()
  first_name: string;

  @IsNotEmpty()
  @IsString()
  last_name: string;

  @IsNotEmpty()
  @IsString()
  phone: string;

  @IsNotEmpty()
  @IsString()
  bio: string;

  @IsNotEmpty()
  @IsString()
  language: string;

  @IsNotEmpty()
  @IsString()
  education: string;

  @IsNotEmpty()
  @IsString()
  about: string;

  @IsEmpty({ message: "photo_url can not be sent, upload a picture instead" })
  photo_url?: string;

  @IsNotEmpty()
  @IsBoolean()
  is_active: boolean;
}
