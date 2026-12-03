// Shared field rules. Keep these in sync with frontend/src/types/zodSchemas.ts
import { applyDecorators } from '@nestjs/common';
import { Matches, MaxLength, MinLength } from 'class-validator';

export const IsPersonName = () =>
  applyDecorators(
    MinLength(1, { message: '$property is required' }),
    MaxLength(50, { message: '$property is too long (max 50 characters)' }),
  );

export const IsPhone = () =>
  Matches(/^\+?\d{10,15}$/, {
    message: '$property must contain 10 to 15 digits (optional +)',
  });

export const IsAddress = () =>
  MaxLength(200, { message: 'address is too long (max 200 characters)' });
