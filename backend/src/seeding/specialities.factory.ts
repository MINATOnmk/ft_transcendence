import { setSeederFactory } from "typeorm-extension";
import { faker } from "@faker-js/faker";
import { Specialties } from "../specialties/entities/specialty.entity.js";

export const doctorSpecialities = [
  "General Practitioner",
  "Cardiology",
  "Dermatology",
  "Pediatrics",
  "Neurology",
  "Psychiatry",
  "Psychology",
  "Ophthalmology",
  "Otolaryngology (ENT)",
  "Orthopedics",
  "Gynecology",
  "Obstetrics",
  "Urology",
  "Gastroenterology",
  "Pulmonology",
  "Endocrinology",
  "Nephrology",
  "Oncology",
  "Radiology",
  "Anesthesiology",
  "Rheumatology",
  "Hematology",
  "Infectious Disease",
  "General Surgery",
  "Plastic Surgery",
  "Neurosurgery",
  "Cardiothoracic Surgery",
  "Vascular Surgery",
  "Dentistry",
  "Orthodontics",
  "Periodontics",
  "Oral Surgery",
  "Physical Medicine and Rehabilitation",
  "Physiotherapy",
  "Emergency Medicine",
  "Sports Medicine",
  "Geriatrics",
  "Family Medicine",
  "Occupational Medicine",
  "Allergy and Immunology",
  "Nutrition and Dietetics",
  "Medical Genetics",
  "Pathology",
  "Nuclear Medicine",
  "Palliative Care",
] as const;

export const specialtiesFactory = setSeederFactory(Specialties, () => {
    const specialties = new Specialties();

    specialties.name = faker.helpers.arrayElement(doctorSpecialities);

    return specialties;
});