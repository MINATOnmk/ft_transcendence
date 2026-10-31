import { PartialType } from '@nestjs/mapped-types';
import { CreateMedical } from './create-medical.dto.js';

export class UpdateMedical extends PartialType(CreateMedical) {}
