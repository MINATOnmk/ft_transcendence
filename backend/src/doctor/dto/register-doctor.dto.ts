import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsUUID,
  MinLength,
  MaxLength,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class RegisterDoctorDto {
	@ApiProperty({
    description: 'Unique identifier (UUID) of the clinic where the doctor will work.',
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsNotEmpty()
  @IsUUID()
  clinic_id: string;

  @ApiProperty({
    description: "Doctor's first name.",
    example: 'Itachi',
  })
  @IsNotEmpty()
  @IsString()
  first_name: string;

  @ApiProperty({
    description: "Doctor's last name.",
    example: 'Utchiha',
  })
  @IsNotEmpty()
  @IsString()
  last_name: string;

  @ApiProperty({
    description: "Doctor's email address. It will be used to create the doctor's login account.",
    format: 'email',
    example: 'itachi.utchiha@example.com',
  })
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: "Initial password for the doctor's login account. Must contain at least 8 characters.",
    format: 'password',
    writeOnly: true,
    minLength: 8,
    example: 'Itachi123!',
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(8)
  @MaxLength(50)
  password: string;
}
