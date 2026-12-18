import { IsEmpty, IsEnum, IsNotEmpty, IsString, IsUUID } from "class-validator";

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

  @IsEmpty({ message: "photo_url can not be sent, upload a picture instead" })
  photo_url?: string;

  @IsNotEmpty()
  @IsEnum(register_status)
  status: register_status;
}
