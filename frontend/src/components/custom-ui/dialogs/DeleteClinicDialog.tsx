import { LuTrash2, LuTriangleAlert } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { dialogStyle } from "./dialogStyles";

type DeleteClinicDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  clinicName?: string;
  deleting: boolean;
  onConfirm: () => void;
};

export function DeleteClinicDialog({
  open,
  onOpenChange,
  clinicName,
  deleting,
  onConfirm,
}: DeleteClinicDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!deleting) onOpenChange(next);
      }}
    >
      <DialogContent className={`${dialogStyle.content} sm:max-w-md`}>
        <DialogHeader className={dialogStyle.header}>
          <div className={dialogStyle.dangerIcon}>
            <LuTriangleAlert className="size-6" />
          </div>
          <div className="min-w-0 flex-1">
            <DialogTitle className={dialogStyle.title}>
              Delete{" "}
              <span className="text-(--primary-color)">
                {" "}
                {clinicName || "clinic"}
              </span>
              ?
            </DialogTitle>
            <DialogDescription className={dialogStyle.description}>
              This action cannot be undone.
            </DialogDescription>
          </div>
        </DialogHeader>
        <div className={dialogStyle.body}>
          This will permanently delete your clinic, its staff profiles and
          schedules. Patients can still see their bookings and results.
        </div>
        <DialogFooter className={dialogStyle.footer}>
          <Button
            type="button"
            className="btnGhost"
            disabled={deleting}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={deleting}
            onClick={onConfirm}
          >
            {deleting ? <Spinner /> : <LuTrash2 />} Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
