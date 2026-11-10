import { IsEnum,IsOptional,IsUUID,IsDateString} from 'class-validator';
import { BookingStatus } from '../enums/booking-status.enum.js';
export class FilterBookingDto {
    @IsUUID()
    @IsOptional()
    patient_id? : string;
    @IsUUID()
    @IsOptional()
    created_by? : string;
    @IsEnum(BookingStatus) 
    @IsOptional() 
    status? : BookingStatus;
    @IsUUID() 
    @IsOptional() 
    doctor_id ? : string;
    @IsDateString() 
    @IsOptional() 
    date?: string;
    @IsUUID() 
    @IsOptional() 
    clinic_id?: string;
}