import { PartialType } from '@nestjs/mapped-types';
import { CreateReceptionDto } from './create-reception.dto.js';
import { IsEmail, IsOptional } from 'class-validator';

export class UpdateReceptionDto extends PartialType(CreateReceptionDto) {
    @IsEmail()
    @IsOptional()
    email?: string;
}
