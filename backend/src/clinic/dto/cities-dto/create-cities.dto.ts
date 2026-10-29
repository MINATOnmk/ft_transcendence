import { IsNotEmpty, IsString, IsUUID } from "class-validator";

export class CreateCitiesDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  region?: string;
}
