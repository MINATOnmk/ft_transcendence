import { useState } from "react";
import { toast } from "react-toastify";
import { LuTrash2, LuTriangleAlert } from "react-icons/lu";
import api from "@/APIs/api";
import { getErrorMessage } from "@/services/authService";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { dialogStyle } from "./dialogStyles";

type SuperUserDeleteButtonProps = {
  // API path to call with DELETE, e.g. "/clinic/<id>"
  endpoint: string;
  // what is deleted, shown in the dialog and the toasts, e.g. "Clinic"
  label: string;
  // name of the item, e.g. the clinic name
  name: string;
  // what else gets deleted with it
  warning: string;
  onDeleted: () => void;
};

// Trash button + confirmation dialog used in the super-user dashboard lists.
export function SuperUserDeleteButton({
  endpoint,
  label,
  name,
  warning,
  onDeleted,
}: SuperUserDeleteButtonProps) {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(endpoint);
      toast.success(`${label} deleted successfully.`);
      setOpen(false);
      onDeleted();
    } catch (error) {
      toast.error(`Error deleting ${label.toLowerCase()}: ${getErrorMessage(error)}`);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!deleting) setOpen(next);
      }}
    >
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="secondary"
            aria-label={`Delete ${label.toLowerCase()} ${name}`}
            className="cursor-pointer bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-800"
          >
            <LuTrash2 />
          </Button>
        }
      />
      <DialogContent className={`${dialogStyle.content} sm:max-w-md`}>
        <DialogHeader className={dialogStyle.header}>
          <div className={dialogStyle.dangerIcon}>
            <LuTriangleAlert className="size-6" />
          </div>
          <div className="min-w-0 flex-1">
            <DialogTitle className={dialogStyle.title}>
              Delete <span className="text-(--primary-color)">{name}</span>?
            </DialogTitle>
            <DialogDescription className={dialogStyle.description}>
              This action cannot be undone.
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className={dialogStyle.body}>{warning}</div>

        <DialogFooter className={dialogStyle.footer}>
          <Button
            type="button"
            className="btnGhost"
            disabled={deleting}
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={deleting}
            onClick={handleDelete}
          >
            {deleting ? <Spinner /> : <LuTrash2 />} Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
