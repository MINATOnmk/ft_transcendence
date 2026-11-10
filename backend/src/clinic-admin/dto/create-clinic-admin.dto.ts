import { IsEnum, IsNotEmpty, IsString, IsUUID } from "class-validator";

enum register_status {
  PENDING = "pending_registration",
  FINISH = "finish_registration",
}

export class CreateClinicAdminDto {
  @IsNotEmpty()
  @IsUUID()
  user_id: string;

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
  cin: string;

  @IsNotEmpty()
  @IsString()
  photo_url?: string;

  @IsNotEmpty()
  @IsEnum(register_status)
  status: register_status;
}
