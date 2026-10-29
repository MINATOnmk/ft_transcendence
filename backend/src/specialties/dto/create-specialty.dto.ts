import { IsNotEmpty, IsString, IsUUID } from "class-validator";

export class CreateSpecialtyDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}
