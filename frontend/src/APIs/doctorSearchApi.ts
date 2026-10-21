export interface DoctorSearchParams {
  name?: string;
  specialty?: string;
  city?: string;
}

/* Original API implementation kept here for easy restoration.
import { api } from "./api";

export const searchDoctors = async (
  filters: DoctorSearchParams,
  signal?: AbortSignal,
) => {
  const response = await api.get("/clinic-search/doctors", {
    params: {
      name: filters.name?.trim() || undefined,
      specialty: filters.specialty?.trim() || undefined,
      city: filters.city?.trim() || undefined,
    },
    signal,
  });

  return response.data;
};
*/

const fakeDoctors = [
  { id: "fake-001", name: "Amelia Carter", first_name: "Amelia", last_name: "Carter", specialty: "Cardiology", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-21T14:00:00" },
  { id: "fake-002", name: "Youssef Benali", first_name: "Youssef", last_name: "Benali", specialty: "Dermatology", city: "Rabat", clinic: { city: "Rabat" }, nextAvailable: "2026-10-22T09:30:00" },
  { id: "fake-003", name: "Sofia Martin", first_name: "Sofia", last_name: "Martin", specialty: "Pediatrics", city: "Marrakesh", clinic: { city: "Marrakesh" }, nextAvailable: "2026-10-21T16:15:00" },
  { id: "fake-004", name: "Omar Haddad", first_name: "Omar", last_name: "Haddad", specialty: "Neurology", city: "Tangier", clinic: { city: "Tangier" }, nextAvailable: "2026-10-23T11:00:00" },
  { id: "fake-005", name: "Nora El Idrissi", first_name: "Nora", last_name: "El Idrissi", specialty: "Gynecology", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-22T13:45:00" },
  { id: "fake-006", name: "Adam Williams", first_name: "Adam", last_name: "Williams", specialty: "Orthopedics", city: "Agadir", clinic: { city: "Agadir" }, nextAvailable: "2026-10-26T10:30:00" },
  { id: "fake-007", name: "Leila Amrani", first_name: "Leila", last_name: "Amrani", specialty: "Ophthalmology", city: "Rabat", clinic: { city: "Rabat" }, nextAvailable: "2026-10-21T17:00:00" },
  { id: "fake-008", name: "Daniel Cohen", first_name: "Daniel", last_name: "Cohen", specialty: "Dentistry", city: "Fes", clinic: { city: "Fes" }, nextAvailable: "2026-10-22T08:45:00" },
  { id: "fake-009", name: "Maya Rossi", first_name: "Maya", last_name: "Rossi", specialty: "Psychiatry", city: "Marrakesh", clinic: { city: "Marrakesh" }, nextAvailable: "2026-10-28T15:30:00" },
  { id: "fake-010", name: "Karim Alaoui", first_name: "Karim", last_name: "Alaoui", specialty: "General Practice", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-21T12:00:00" },
  { id: "fake-011", name: "Emma Johnson", first_name: "Emma", last_name: "Johnson", specialty: "Endocrinology", city: "Rabat", clinic: { city: "Rabat" }, nextAvailable: "2026-10-23T14:30:00" },
  { id: "fake-012", name: "Hassan Tazi", first_name: "Hassan", last_name: "Tazi", specialty: "Urology", city: "Oujda", clinic: { city: "Oujda" }, nextAvailable: "2026-10-27T09:00:00" },
  { id: "fake-013", name: "Chloe Bernard", first_name: "Chloe", last_name: "Bernard", specialty: "Pulmonology", city: "Tangier", clinic: { city: "Tangier" }, nextAvailable: "2026-10-22T11:15:00" },
  { id: "fake-014", name: "Samir Berrada", first_name: "Samir", last_name: "Berrada", specialty: "Gastroenterology", city: "Fes", clinic: { city: "Fes" }, nextAvailable: "2026-10-22T16:00:00" },
  { id: "fake-015", name: "Lina Haddou", first_name: "Lina", last_name: "Haddou", specialty: "Rheumatology", city: "Agadir", clinic: { city: "Agadir" }, nextAvailable: "2026-10-26T13:00:00" },
  { id: "fake-016", name: "Thomas Green", first_name: "Thomas", last_name: "Green", specialty: "Oncology", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-28T10:00:00" },
  { id: "fake-017", name: "Salma Naciri", first_name: "Salma", last_name: "Naciri", specialty: "ENT", city: "Rabat", clinic: { city: "Rabat" }, nextAvailable: "2026-10-21T09:15:00" },
  { id: "fake-018", name: "Hugo Petit", first_name: "Hugo", last_name: "Petit", specialty: "Radiology", city: "Marrakesh", clinic: { city: "Marrakesh" }, nextAvailable: "2026-10-23T08:30:00" },
  { id: "fake-019", name: "Aya Mansouri", first_name: "Aya", last_name: "Mansouri", specialty: "Nephrology", city: "Tangier", clinic: { city: "Tangier" }, nextAvailable: "2026-10-27T15:45:00" },
  { id: "fake-020", name: "Bilal Chraibi", first_name: "Bilal", last_name: "Chraibi", specialty: "Sports Medicine", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-22T10:15:00" },
];

export const searchDoctors = async (
  filters: DoctorSearchParams,
  signal?: AbortSignal,
) => {
  if (signal?.aborted) {
    throw new DOMException("The doctor search was aborted.", "AbortError");
  }

  const name = filters.name?.trim().toLowerCase();
  const specialty = filters.specialty?.trim().toLowerCase();
  const city = filters.city?.trim().toLowerCase();

  return fakeDoctors
    .filter((doctor) =>
      (!name || doctor.name.toLowerCase().includes(name)) &&
      (!specialty || doctor.specialty.toLowerCase().includes(specialty)) &&
      (!city || doctor.city.toLowerCase().includes(city)),
    )
    .map((doctor) => ({ ...doctor, speciality: doctor.specialty }));
};