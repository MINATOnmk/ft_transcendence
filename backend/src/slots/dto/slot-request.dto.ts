import { IsDateString, IsUUID, Matches } from "class-validator";

export class SlotRequestDto {

  @IsUUID('4')
  doctor_id: string;

  @IsUUID('4')
  clinic_id: string;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  date: string;
}
