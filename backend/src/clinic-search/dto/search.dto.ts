import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class SearchPagination{
    @Type(() => Number)
    @IsInt()
    @IsOptional()
    @Min(1)
    page = 1;

    @Type(() => Number)
    @IsInt()
    @IsOptional()
    @Min(10)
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
}