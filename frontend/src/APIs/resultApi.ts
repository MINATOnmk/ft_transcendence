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
  doctor_id: string;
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
  attachments?: ResultAttachment[];
}

const USE_FAKE_DATA = false;

const fakeResult: Result = {
  id: "fake-result",
  booking_id: "fake-booking",
  doctor_id: "8aa1fc84-c4e6-4801-a614-a60dec7ce7bb",
  symptoms: "Headache for 3 days, mild fever (38.2°C) and sore throat.",
  diagnosis: "Acute viral pharyngitis",
  treatment: "Rest, drink a lot of water and gargle with warm salt water twice a day.",
  prescription:
    "Paracetamol 1g: 1 tablet every 8 hours for 5 days.\nVitamin C 500mg: 1 tablet per day for 10 days.",
  recommendations: "Avoid cold drinks and stay home for 2 days. Come back if the fever goes above 39°C.",
  lab_tests_requested: "Complete blood count (CBC)\nC-reactive protein (CRP)",
  follow_up_required: true,
  follow_up_date: "2026-12-20",
  created_at: "2026-12-04T10:30:00.000Z",
  doctor: {
    first_name: "Sara",
    last_name: "Amrani",
  },
  booking: {
    slot: {
      date: "2026-12-04",
      start_time: "10:00",
      clinic: { name: "Clinique Al Amal" },
    },
  },
  attachments: [
    {
      id: "fake-file-1",
      title: "Throat photo",
      file_type: "image/jpeg",
      file_url: "/public/assets/logos/bb05da30-1d12-43a8-9514-fffaadab67b2.jpg",
      created_at: "2026-12-04T10:35:00.000Z",
    },
    {
      id: "fake-file-2",
      title: "Blood test request.pdf",
      file_type: "application/pdf",
      file_url: "/public/assets/logos/bb05da30-1d12-43a8-9514-fffaadab67b2.jpg",
      created_at: "2026-12-04T10:36:00.000Z",
    },
  ],
};

export async function getBookingResult(bookingId: string) {
  if (USE_FAKE_DATA) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ...fakeResult, booking_id: bookingId };
  }

  const response = await api.get<Result[]>("/results", {
    params: { booking_id: bookingId },
  });

  if (response.data.length === 0) {
    return null;
  }
  return response.data[0];
}

export function getAttachmentUrl(attachment: ResultAttachment) {
  if (USE_FAKE_DATA) {
    return attachment.file_url;
  }
  return `/api/result-attachments/${attachment.id}/file`;
}
