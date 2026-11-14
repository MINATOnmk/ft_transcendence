import { Button } from "@/components/ui/button";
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
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import type { DoctorProfileData } from "@/pages/DoctorProfile/DoctorProfile";
import { DateSelection } from "./Dateselection";

export function BookingDialog({
  test,
  doctor,
}: {
  test: string;
  doctor: DoctorProfileData;
}) {
  return (
    <Dialog>
      <DialogTrigger render={<div className={test}>Book appointment</div>} />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="flex-row">
          <Avatar className="h-11 w-11">
            {/* URL can be dynamically fed from your clinic's doctor operations data */}
            <AvatarImage src={doctor.photoUrl} alt={doctor.name} />
            <AvatarFallback className="bg-blue-50 text-blue-600 font-medium">
              {doctor.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .substring(0, 2)
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <DialogTitle className="text-lg font-semibold tracking-tight">
              Book appointment
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {doctor.name}·{doctor.speciality}
            </DialogDescription>
          </div>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <DateSelection doctorId={doctor.id}></DateSelection>
          </Field>
          <Field>
            <Label htmlFor="username-1">Username</Label>
            <Input id="username-1" name="username" defaultValue="@peduarte" />
          </Field>
        </FieldGroup>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
