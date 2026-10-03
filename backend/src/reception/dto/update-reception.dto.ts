import { PartialType } from '@nestjs/mapped-types';
import { CreateReceptionDto } from './create-reception.dto.js';

export class UpdateReceptionDto extends PartialType(CreateReceptionDto) {}
