import { IsEnum,IsOptional,IsUUID,IsDateString} from 'class-validator';
import { BookingStatus } from '../enums/booking-status.enum.js';
export class FilterBookingDto {
    @IsUUID('4')
    @IsOptional()
    patient_id? : string;
    @IsUUID('4')
    @IsOptional()
    created_by? : string;
    @IsEnum(BookingStatus) 
    @IsOptional() 
    status? : BookingStatus;
    @IsUUID('4') 
    @IsOptional() 
    doctor_id ? : string;
    @IsDateString() 
    @IsOptional() 
    date?: string;
    @IsUUID('4') 
    @IsOptional() 
    clinic_id?: string;
}