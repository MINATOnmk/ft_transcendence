// Shared field rules. Keep these in sync with frontend/src/types/zodSchemas.ts
import { applyDecorators } from '@nestjs/common';
import { Matches, MaxLength, MinLength, ValidateBy } from 'class-validator';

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

const MAX_AGE_YEARS = 130;

export const IsBirthDate = () =>
  ValidateBy({
    name: 'isBirthDate',
    validator: {
      validate(value: unknown): boolean {
        if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const date = new Date(`${value}T00:00:00Z`);
        if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return false;

        const today = new Date();
        const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
        const oldest = Date.UTC(today.getFullYear() - MAX_AGE_YEARS, today.getMonth(), today.getDate());
        return date.getTime() <= todayUtc && date.getTime() >= oldest;
      },
      defaultMessage: () =>
        `dateOfBirth must be a valid date (YYYY-MM-DD), not in the future and not more than ${MAX_AGE_YEARS} years ago`,
    },
  });
