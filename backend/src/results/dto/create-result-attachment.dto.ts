import { IsOptional, IsString, MaxLength } from "class-validator";

export class CreateResultAttachmentDto {
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;
}
