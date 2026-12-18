import { IsEmail, IsEnum, IsNotEmpty, IsString, IsUUID, MinLength, MaxLength } from "class-validator";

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
  @MinLength(8)
  @MaxLength(50)
  password: string;
}
