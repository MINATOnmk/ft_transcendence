import { Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export const DOCTOR_SORTS = ['name_asc', 'name_desc', 'city', 'newest'] as const;
export type DoctorSort = (typeof DOCTOR_SORTS)[number];

export class SearchPagination{
    @Type(() => Number)
    @IsInt()
    @IsOptional()
    @Min(1)
    page = 1;

    @Type(() => Number)
    @IsInt()
    @IsOptional()
    @Min(1)
    @Max(100)
    limit = 10;

    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    speciality?: string;

    @IsString()
    @IsOptional()
    city?: string;

    @IsIn(DOCTOR_SORTS)
    @IsOptional()
    sort: DoctorSort = 'name_asc';
}
