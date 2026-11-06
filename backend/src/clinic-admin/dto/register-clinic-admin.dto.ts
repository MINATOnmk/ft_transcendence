import { IsEmail, IsEnum, IsNotEmpty, IsString, IsUUID } from "class-validator";

enum register_status {
  PENDING = "pending_registration",
  FINISH = "finish_registration",
}

export class RegisterClinicAdminDto {
  @IsNotEmpty()
  @IsString()
  first_name: string;

  @IsNotEmpty()
  @IsString()
  last_name: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}
