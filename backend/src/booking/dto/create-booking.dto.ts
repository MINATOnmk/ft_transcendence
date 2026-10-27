import { IsUUID } from "class-validator";

export class CreateBookingDto {
    @IsUUID('4')
    slot_id:string;
}
