import { IsEmail, IsEnum, IsNotEmpty, IsString, IsUUID } from "class-validator";

enum register_status {
  PENDING = "pending_registration",
  FINISH = "finish_registration",
}

export class RegisterClinicAdminDto {
  @IsNotEmpty()
  @IsString()
  firstName: string;

  @IsNotEmpty()
  @IsString()
  lastName: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}
