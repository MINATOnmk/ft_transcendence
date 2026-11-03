import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class SearchPagination{
    @IsInt()
    @IsOptional()
    @Min(1)
    @Type(() => Number)
    page = 1;

    @IsInt()
    @IsOptional()
    @Min(10)
    @Max(100)
    @Type(() => Number)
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