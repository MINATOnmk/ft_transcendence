import { IsDateString, IsUUID, Matches } from "class-validator";

export class SlotRequestDto {

  @IsUUID()
  doctor_id: string;

  @IsUUID()
  clinic_id: string;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  date: string;
}
