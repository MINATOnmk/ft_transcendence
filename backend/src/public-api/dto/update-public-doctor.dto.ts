
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdatePublicDoctorDto {
  @ApiPropertyOptional({ description: "Doctor's specialty ID", format: 'uuid' })
  @IsOptional()
  @IsUUID()
  specialty_id?: string;

  @ApiPropertyOptional({ description: "Doctor's first name", example: 'Itachi' })
  @IsOptional()
  @IsString()
  first_name?: string;

  @ApiPropertyOptional({ description: "Doctor's last name", example: 'Utchiha' })
  @IsOptional()
  @IsString()
  last_name?: string;

  @ApiPropertyOptional({ description: "Doctor's phone number" })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ description: "Doctor's national identity number" })
  @IsOptional()
  @IsString()
  cin?: string;

  // @ApiPropertyOptional({ description: "Doctor's biography" })
  // @IsOptional()
  // @IsString()
  // bio?: string;

  @ApiPropertyOptional({ description: 'Languages spoken by the doctor' })
  @IsOptional()
  @IsString()
  language?: string;

  @ApiPropertyOptional({ description: "Doctor's educational qualifications" })
  @IsOptional()
  @IsString()
  education?: string;

  @ApiPropertyOptional({ description: "Additional information about the doctor" })
  @IsOptional()
  @IsString()
  about?: string;

  @ApiPropertyOptional({ description: "URL of the doctor's profile photo" })
  @IsOptional()
  @IsString()
  photo_url?: string;

  @ApiPropertyOptional({ description: 'Whether the doctor is active' })
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;

  @ApiPropertyOptional({ description: "Doctor's email address", format: 'email' })
  @IsOptional()
  @IsEmail()
  email?: string;
}
