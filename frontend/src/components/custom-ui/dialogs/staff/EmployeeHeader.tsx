import { UserRole } from "@/types/UsersTypes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Employee } from "./staffUtils";

export function EmployeeHeader({ employee }: { employee: Employee | null }) {
  const isDoctor = employee?.user?.role === UserRole.DOCTOR;

  return (
    <div className="mb-6 flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
      <Avatar size="default" className="h-14 w-14">
        <AvatarImage src={employee?.photo_url} alt="profile" />
        <AvatarFallback>
          {employee?.first_name?.[0]?.toUpperCase()}
          {employee?.last_name?.[0]?.toUpperCase()}
        </AvatarFallback>
      </Avatar>

      <div className="flex flex-col items-start">
        <p className="flex flex-wrap items-center gap-2 text-base font-bold capitalize text-slate-900">
          <span>
            {isDoctor && "Dr. "}
            {employee?.last_name} {employee?.first_name}
          </span>
          <Badge
            variant="secondary"
            className={`capitalize ${isDoctor ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}
          >
            {employee?.user?.role}
          </Badge>
        </p>
        <p className="text-sm text-slate-500">{employee?.user?.email}</p>
      </div>
    </div>
  );
}
