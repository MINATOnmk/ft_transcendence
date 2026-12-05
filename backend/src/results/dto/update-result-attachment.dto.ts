import { IsString, MaxLength } from "class-validator";

export class UpdateResultAttachmentDto {
  @IsString()
  @MaxLength(255)
  title: string;
}
