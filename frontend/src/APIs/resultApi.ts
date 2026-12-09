import api from "./api";

export interface ResultAttachment {
  id: string;
  title: string | null;
  file_type: string | null;
  file_url: string;
  created_at: string;
}

export interface Result {
  id: string;
  booking_id: string;
  doctor_id: string | null;
  symptoms: string | null;
  diagnosis: string | null;
  treatment: string | null;
  prescription: string | null;
  recommendations: string | null;
  lab_tests_requested: string | null;
  follow_up_required: boolean;
  follow_up_date: string | null;
  created_at: string;
  doctor?: {
    first_name: string;
    last_name: string;
  } | null;
  booking?: {
    slot?: {
      date: string;
      start_time: string;
      clinic?: { name: string } | null;
    } | null;
  } | null;
  attachment: ResultAttachment | null;
}

type ResultResponse = Omit<Result, "attachment"> & { attachments?: ResultAttachment[] | null };



export async function getBookingResult(bookingId: string) {

  const response = await api.get<ResultResponse[]>("/results", {
    params: { booking_id: bookingId },
  });

  if (response.data.length === 0) {
    return null;
  }
  const { attachments, ...result } = response.data[0];
  return { ...result, attachment: attachments?.[0] ?? null };
}

export function getAttachmentUrl(attachment: ResultAttachment) {
  return `/api/result-attachments/${attachment.id}/file`;
}
