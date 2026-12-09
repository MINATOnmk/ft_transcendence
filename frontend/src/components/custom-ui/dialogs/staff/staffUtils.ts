import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import api from "@/APIs/api";
import {
  UserRole,
  type DoctorType,
  type ReceptionType,
} from "@/types/UsersTypes";

export type Employee = DoctorType | ReceptionType;

export const getPath = (role: UserRole) =>
  role === UserRole.DOCTOR ? "doctor" : "reception";

export const getName = (role: UserRole) =>
  role === UserRole.DOCTOR ? "doctor" : "reception staff";

export const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message;
  }
  return "Something went wrong";
};

export function useEmployee(id: string, role: UserRole, open: boolean) {
  const [employee, setEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    if (!open) return;

    api
      .get(`/${getPath(role)}/${id}`)
      .then((res) => setEmployee(res.data.data))
      .catch((error) => toast.error(getErrorMessage(error)));
  }, [id, role, open]);

  return employee;
}
