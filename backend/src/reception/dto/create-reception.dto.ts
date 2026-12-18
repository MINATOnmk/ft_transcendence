import { IsEmpty, IsNotEmpty, IsString, IsUUID } from "class-validator";

export class CreateReceptionDto {
  @IsNotEmpty()
  @IsUUID()
  user_id: string;

  @IsNotEmpty()
  @IsString()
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

  @IsEmpty({ message: "photo_url can not be sent, upload a picture instead" })
  photo_url?: string;

  @IsNotEmpty()
  is_active: boolean;
}
