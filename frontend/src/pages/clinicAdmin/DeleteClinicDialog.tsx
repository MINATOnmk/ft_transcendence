import { LuTrash2 } from "react-icons/lu";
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
      <DialogContent className="globale-card-style  p-4! sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-slate-900">
            Delete <span className="text-(--primary-color)"> {clinicName || "clinic"}</span>?
          </DialogTitle>
          <DialogDescription>
            This will permanently delete your clinic, its employees, schedules and
            bookings. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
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
