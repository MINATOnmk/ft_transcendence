import { useState } from "react";
import { toast } from "react-toastify";
import { LuTrash, LuTriangleAlert } from "react-icons/lu";
import api from "@/APIs/api";
import { UserRole } from "@/types/UsersTypes";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { dialogStyle } from "../dialogStyles";
import { getErrorMessage, getName, getPath } from "./staffUtils";

export const ModalDelete = ({ id, role }: { id: string; role: UserRole }) => {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/${getPath(role)}/${id}`);
      toast.success(`${getName(role)} deleted successfully!`);
      setOpen(false);
    } catch (error) {
      toast.error(`Error deleting ${getName(role)}: ${getErrorMessage(error)}`);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="secondary"
            className="cursor-pointer bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-800"
          >
            <LuTrash />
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
              Delete <span className="text-(--primary-color)">Employee</span>
            </DialogTitle>
            <DialogDescription className={dialogStyle.description}>
              This action cannot be undone.
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className={dialogStyle.body}>
          Are you sure you want to delete this employee? They will lose access
          to the clinic's system and all associated data.
        </div>

        <DialogFooter className={dialogStyle.footer}>
          <DialogClose render={<Button className="btnGhost">Cancel</Button>} />
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
