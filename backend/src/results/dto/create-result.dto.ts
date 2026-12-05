import { IsBoolean, IsDateString, IsOptional, IsString, IsUUID, MaxLength } from "class-validator";

export class CreateResultDto {
  @IsUUID()
  booking_id: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  symptoms?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  diagnosis?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  treatment?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  prescription?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  recommendations?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  lab_tests_requested?: string;

  @IsOptional()
  @IsBoolean()
  follow_up_required?: boolean;

  @IsOptional()
  @IsDateString()
  follow_up_date?: string;
}
