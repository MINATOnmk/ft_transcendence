import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class UpdateSuperUserDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  lastName?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  photo_url?: string;
}
