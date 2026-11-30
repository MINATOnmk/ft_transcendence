import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { getReceptionBookings, type ReceptionBooking } from "@/APIs/bookingApi";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { getLocalDate } from "@/pages/reception/appointmentHelpers";
import { useAuth } from "@/context/useAuth";
import { getErrorMessage } from "@/services/authService";

export default function DoctorPatients() {
  const { profile } = useAuth();
  const doctorId = profile?.id;
  const [bookings, setBookings] = useState<ReceptionBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!doctorId) return;
    const controller = new AbortController();

    async function load() {
      setIsLoading(true);
      try {
        const data = await getReceptionBookings(getLocalDate(new Date()), controller.signal);
        if (controller.signal.aborted) return;
        setBookings(data.filter((booking) => booking.slot.doctor_id === doctorId));
      } catch (err) {
        if (!controller.signal.aborted) {
          toast.error(getErrorMessage(err, "Could not load patients."));
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [doctorId]);

  const patients = useMemo(() => {
    const map = new Map<string, { id: string; fullName: string; phone: string }>();
    bookings.forEach((booking) => {
      const patient = booking.patient;
      if (!patient) return;
      const fullName = `${patient.firstName ?? ""} ${patient.lastName ?? ""}`.trim();
      map.set(patient.id, {
        id: patient.id,
        fullName: fullName || "Unknown patient",
        phone: patient.phone || "No phone",
      });
    });
    return [...map.values()];
  }, [bookings]);

  return (
    <>
      <DashTitle
        subtitle="DOCTOR PATIENTS"
        title="Today Patient List"
        Description="Quick list of patients scheduled with you today."
      />

      <section className="relative -mt-12 w-full px-6 pb-18 md:px-12">
        <div className="rounded-[18px] border border-[#e3eaf6] bg-white p-5 md:p-6">
          {isLoading && <p className="text-sm text-[#5b6783]">Loading patients...</p>}

          {!isLoading && patients.length === 0 && (
            <p className="text-sm text-[#5b6783]">No patients scheduled for today.</p>
          )}

          {!isLoading && patients.length > 0 && (
            <div className="space-y-3">
              {patients.map((patient) => (
                <article
                  key={patient.id}
                  className="flex items-center justify-between rounded-xl border border-[#edf2fb] px-4 py-3"
                >
                  <p className="font-semibold text-[#0b1437]">{patient.fullName}</p>
                  <p className="text-sm text-[#5b6783]">{patient.phone}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
