import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "@/APIs/api";
import { getErrorMessage } from "@/services/authService";

import { DashTitle } from "@/components/custom-ui/DashTitle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import AddResultCard from "./components/AddResultCard";
import { Button } from "@/components/ui/button";
import { ResultDialog } from "@/components/custom-ui/dialogs/ResultDialog";

type Patient = {
  firstName: string;
  lastName: string;
  phone: string | null;
  cin: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  address: string | null;
  emergencyContactPhone: string | null;
  photo_url: string | null;
};

type Medical = {
  blood_type: string | null;
  allergies: string | null;
  medical_history: string | null;
  chronic_conditions: string | null;
  current_medications: string | null;
  emergency_medical_notes: string | null;
};

type Booking = {
  id: string;
  patient_id: string;
  reason: string | null;
  status: string;
  slot: {
    date: string;
    start_time: string;
    end_time: string;
  };
};

function InfoItem({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium text-ink">{value || "—"}</p>
    </div>
  );
}

function PatientInfoCard({ patient }: { patient: Patient }) {
  const fullName = `${patient.firstName} ${patient.lastName}`;
  const initials = patient.firstName[0] + patient.lastName[0];

  return (
    <Card className="w-full globale-card-style">
      <CardHeader>
        <CardTitle className="text-lg font-bold tracking-tight text-ink">
          Patient <span className="text-(--primary-color)">information</span>
        </CardTitle>
        <CardDescription className="text-sm text-ink-soft">
          Personal details of the patient.
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-start">
        <Avatar className="size-20 shrink-0 ring-4 ring-blue-100">
          <AvatarImage
            src={patient.photo_url ?? undefined}
            alt="Patient photo"
            className="object-cover"
          />
          <AvatarFallback className="bg-blue-100 text-xl font-extrabold text-blue-700">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem label="Full name" value={fullName} />
          <InfoItem label="Phone" value={patient.phone} />
          <InfoItem label="CIN" value={patient.cin} />
          <InfoItem label="Gender" value={patient.gender} />
          <InfoItem label="Date of birth" value={patient.dateOfBirth} />
          <InfoItem label="Address" value={patient.address} />
          <InfoItem
            label="Emergency contact"
            value={patient.emergencyContactPhone}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function MedicalInfoCard({ medical }: { medical: Medical | null }) {
  return (
    <Card className="w-full globale-card-style">
      <CardHeader>
        <CardTitle className="text-lg font-bold tracking-tight text-ink">
          Medical <span className="text-(--primary-color)">information</span>
        </CardTitle>
        <CardDescription className="text-sm text-ink-soft">
          Filled in by the patient.
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-5">
        {medical === null ? (
          <p className="text-sm text-ink-soft">No medical information yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem label="Blood type" value={medical.blood_type} />
            <InfoItem label="Allergies" value={medical.allergies} />
            <InfoItem
              label="Chronic conditions"
              value={medical.chronic_conditions}
            />
            <InfoItem
              label="Current medications"
              value={medical.current_medications}
            />
            <InfoItem label="Medical history" value={medical.medical_history} />
            <InfoItem
              label="Emergency notes"
              value={medical.emergency_medical_notes}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function BookingHistoryCard({ bookings }: { bookings: Booking[] }) {
  // id of the booking whose result is open (null = no dialog open)
  const [resultBookingId, setResultBookingId] = useState<string | null>(null);

  return (
    <Card className="w-full globale-card-style">
      <CardHeader>
        <CardTitle className="text-lg font-bold tracking-tight text-ink">
          Booking <span className="text-(--primary-color)">history</span>
        </CardTitle>
        <CardDescription className="text-sm text-ink-soft">
          All the visits of this patient with you.
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-5">
        {bookings.length === 0 ? (
          <p className="text-sm text-ink-soft">No bookings yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>VIEW</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell>{booking.slot.date}</TableCell>
                  <TableCell>
                    {booking.slot.start_time} - {booking.slot.end_time}
                  </TableCell>
                  <TableCell>{booking.reason || "—"}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{booking.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      type="button"
                      className="btnPrimary"
                      onClick={() => setResultBookingId(booking.id)}
                    >
                      View result
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        <ResultDialog
          bookingId={resultBookingId}
          onClose={() => setResultBookingId(null)}
        />
      </CardContent>
    </Card>
  );
}

export default function PatientInfoPage() {
  const { bookingId } = useParams();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [medical, setMedical] = useState<Medical | null>(null);
  const [history, setHistory] = useState<Booking[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const bookingResponse = await api.get(`/booking/${bookingId}`);
        setBooking(bookingResponse.data);
        const patientId = bookingResponse.data.patient_id;

        const patientResponse = await api.get(`/patient/${patientId}`);
        setPatient(patientResponse.data);

        const historyResponse = await api.get("/booking", {
          params: { patient_id: patientId, status: "COMPLETED" },
        });
        setHistory(historyResponse.data);

        try {
          const medicalResponse = await api.get(
            `/patient-medical/${patientId}`,
          );
          setMedical(medicalResponse.data);
        } catch {
          setMedical(null);
        }
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [bookingId]);

  if (loading) {
    return (
      <div className="flex h-60 items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (booking === null || patient === null) {
    return (
      <p className="p-12 text-center text-sm text-ink-soft">
        Patient not found.
      </p>
    );
  }

  return (
    <>
      <DashTitle
        subtitle="Patient"
        title={`${patient.firstName} ${patient.lastName}`}
        Description={`Reason for the visit: ${booking.reason || "not given"}`}
      />

      <section className="-mt-12 flex flex-col gap-6 px-6 pb-18 md:px-12">
        <PatientInfoCard patient={patient} />
        <MedicalInfoCard medical={medical} />
        <BookingHistoryCard bookings={history} />
        {booking.status === "CHECKED_IN" && (
            <AddResultCard bookingId={booking.id} bookingStatus={booking.status} />
        )}
      </section>
    </>
  );
}
