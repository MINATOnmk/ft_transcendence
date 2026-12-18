import { IsNotEmpty, IsString } from 'class-validator';

export class SetupTwoFactorDto {
  @IsString()
  @IsNotEmpty()
  currentPassword: string;
}
