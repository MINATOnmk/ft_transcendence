import { QueryFailedError } from "typeorm";

// Postgres SQLSTATE for unique_violation
const PG_UNIQUE_VIOLATION = "23505";

export function isUniqueViolation(error: unknown): boolean {
  if (!(error instanceof QueryFailedError)) return false;
  const driverError = error.driverError as { code?: string } | undefined;
  return driverError?.code === PG_UNIQUE_VIOLATION;
}
