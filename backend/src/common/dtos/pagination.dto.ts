import { Type } from "class-transformer"
import { IsIn, IsNumber, IsOptional, IsPositive, IsString } from "class-validator"


export class PaginationDto {


    @IsNumber()
    @IsOptional()
    @IsPositive()
    @Type(() => Number)
    page : number = 1;
    
    @IsNumber()
    @IsPositive()
    @IsOptional()
    @Type(() => Number)
    limit : number = 10;

    @IsOptional()
    @IsString()
    search?: string;

    @IsOptional()
    @IsIn(["ASC", "DESC"])
    sortOrder?: "ASC" | "DESC";
}
