import { useState } from "react";
import { LuInfo } from "react-icons/lu";
import { UserRole } from "@/types/UsersTypes";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { dialogStyle } from "../dialogStyles";
import { useEmployee } from "./staffUtils";
import { EmployeeHeader } from "./EmployeeHeader";

export const ModalInfo = ({ id, role }: { id: string; role: UserRole }) => {
  const [open, setOpen] = useState(false);
  const employee = useEmployee(id, role, open);

  const doctor = employee && "specialty_id" in employee ? employee : null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="secondary"
            className="cursor-pointer bg-blue-50 text-blue-500 hover:bg-blue-100 hover:text-blue-800"
          >
            <LuInfo />
          </Button>
        }
      />
      <DialogContent className={`${dialogStyle.content} sm:max-w-2xl`}>
        <DialogHeader className={dialogStyle.header}>
          <div className={dialogStyle.icon}>
            <LuInfo className="size-6" />
          </div>
          <div className="min-w-0 flex-1">
            <DialogTitle className={dialogStyle.title}>
              Profile <span className="text-(--primary-color)">info</span>
            </DialogTitle>
            <DialogDescription className={dialogStyle.description}>
              View employee profile information here.
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className={dialogStyle.body}>
          <EmployeeHeader employee={employee} />

          <div>
            <div className={dialogStyle.row}>
              <span className={dialogStyle.rowLabel}>Phone</span>
              <span className={dialogStyle.rowValue}>
                {employee?.phone || "Not Provided"}
              </span>
            </div>
            <div className={dialogStyle.row}>
              <span className={dialogStyle.rowLabel}>CIN</span>
              <span className={dialogStyle.rowValue}>
                <span className="uppercase">{employee?.cin || "Not Provided"}</span>
              </span>
            </div>
            <div className={dialogStyle.row}>
              <span className={dialogStyle.rowLabel}>Joined</span>
              <span className={dialogStyle.rowValue}>
                {employee?.created_at
                  ? new Date(employee.created_at).toLocaleDateString()
                  : "-"}
              </span>
            </div>

            {doctor && (
              <>
                <div className={dialogStyle.row}>
                  <span className={dialogStyle.rowLabel}>Specialty</span>
                  <span className={dialogStyle.rowValue}>
                    {doctor.specialty?.name || "Not Provided"}
                  </span>
                </div>
                <div className={dialogStyle.row}>
                  <span className={dialogStyle.rowLabel}>Language</span>
                  <span className={dialogStyle.rowValue}>
                    {doctor.language
                      ? doctor.language.split("|").join(", ")
                      : "Not Provided"}
                  </span>
                </div>
                <div className={dialogStyle.row}>
                  <span className={dialogStyle.rowLabel}>Education</span>
                  <span className={dialogStyle.rowValue}>
                    {doctor.education || "Not Provided"}
                  </span>
                </div>
                <div className={dialogStyle.row}>
                  <span className={dialogStyle.rowLabel}>About</span>
                  <span className={dialogStyle.rowValue}>
                    {doctor.about || "Not Provided"}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
