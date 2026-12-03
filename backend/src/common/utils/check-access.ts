import { ForbiddenException } from "@nestjs/common";
import type { Request } from "express";
import { DataSource } from "typeorm";
import { UserRole } from "@/common/enums/role.enum.js";
import { Clinic } from "@/clinic/entities/clinic.entity.js";
import { Doctor } from "@/doctor/entities/doctor.entity.js";
import { Reception } from "@/reception/entities/reception.entity.js";

type CurrentUser = { userId: string; email: string; role: UserRole };

export function checkUserId(req: Request, userId: string): void {
  const user = req.user as CurrentUser;

  if (user.role === UserRole.SUPER_ADMIN) {
    return;
  }

  if (user.userId !== userId) {
    throw new ForbiddenException("You can only access your own data");
  }
}

export async function checkClinicId(
  req: Request,
  dataSource: DataSource,
  clinicId: string,
): Promise<void> {
  const user = req.user as CurrentUser;

  if (user.role === UserRole.SUPER_ADMIN) {
    return;
  }

  let userClinicId: string | undefined;

  if (user.role === UserRole.CLINIC_ADMIN) {
    const clinic = await dataSource.getRepository(Clinic).findOne({
      where: { created_by: { user_id: user.userId } },
    });
    userClinicId = clinic?.id;
  }

  if (user.role === UserRole.DOCTOR) {
    const doctor = await dataSource.getRepository(Doctor).findOne({
      where: { user_id: user.userId },
    });
    userClinicId = doctor?.clinic_id;
  }

  if (user.role === UserRole.RECEPTION_EMPLOYEE) {
    const reception = await dataSource.getRepository(Reception).findOne({
      where: { user_id: user.userId },
    });
    userClinicId = reception?.clinic_id;
  }

  if (!userClinicId || userClinicId !== clinicId) {
    throw new ForbiddenException("You don't have access to this clinic");
  }
}
