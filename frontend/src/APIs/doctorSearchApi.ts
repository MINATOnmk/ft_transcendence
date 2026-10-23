export interface DoctorSearchParams {
  name?: string;
  specialty?: string;
  city?: string;
}

export interface DoctorSearchOptions {
  cities: string[];
  specialities: string[];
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

/** Fetch the specialties and cities available for doctor search filters. */
// export const getDoctorSearchOptions =
//   async (): Promise<DoctorSearchOptions> => {
//     const response = await api.get("/clinic-search/options");
//     return response.data;
//   };


const fakeDoctors = [
  { id: "fake-001", name: "Amelia Carter", first_name: "Amelia", last_name: "Carter", specialty: "Cardiology", experienceYears: "12", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-21T14:00:00", languages: ["English", "French"], education: ["MD, Harvard Medical School", "Cardiology Fellowship, Johns Hopkins University", "Advanced Cardiac Imaging, Stanford University"], services: ["Cardiac consultation", "ECG", "Child consultation", "Child consultation", "Child consultation"], about: "Dr. Amelia Carter is a dedicated cardiologist with extensive experience in preventive cardiology, heart failure management, and long-term cardiovascular care. She takes time to understand each patient's history, lifestyle, and concerns before creating a clear treatment plan. Her consultations combine detailed examinations, modern diagnostic methods, and practical guidance that helps patients make confident decisions about their heart health." },
  { id: "fake-002", name: "Youssef Benali", first_name: "Youssef", last_name: "Benali", specialty: "Dermatology", experienceYears: "9", city: "Rabat", clinic: { city: "Rabat" }, nextAvailable: "2026-10-22T09:30:00", languages: ["Arabic", "French"], education: ["MD, Mohammed V University", "Dermatology Residency, University of Rabat", "Clinical Dermatology, University of Lyon"], services: ["Skin consultation", "Acne treatment"], about: "Dr. Youssef Benali is a dermatologist who treats a wide range of skin, hair, and nail conditions. He believes in explaining the cause of each condition in simple language and building realistic treatment plans around the patient's needs. His approach combines medical expertise with careful follow-up, helping patients improve their skin health while feeling comfortable and informed throughout their care." },
  { id: "fake-003", name: "Sofia Martin", first_name: "Sofia", last_name: "Martin", specialty: "Pediatrics", experienceYears: "11", city: "Marrakesh", clinic: { city: "Marrakesh" }, nextAvailable: "2026-10-21T16:15:00", languages: ["French", "Spanish"], education: ["Pediatrics Residency, University of Barcelona", "MD, Autonomous University of Madrid", "Child Health Certification, University of Valencia"], services: ["Child consultation", "Vaccination"], about: "Dr. Sofia Martin provides thoughtful pediatric care for infants, children, and teenagers. She focuses on preventive medicine, healthy development, vaccinations, and the early detection of common childhood conditions. Her calm and friendly consultation style helps children feel at ease and gives parents the information they need to support their child's health at home." },
  { id: "fake-004", name: "Omar Haddad", first_name: "Omar", last_name: "Haddad", specialty: "Neurology", experienceYears: "14", city: "Tangier", clinic: { city: "Tangier" }, nextAvailable: "2026-10-23T11:00:00", languages: ["Arabic", "English"], education: ["MD, Hassan II University", "Neurology Residency, University of Rabat", "Neuroscience Research, University of Toronto"], services: ["Neurological consultation", "Headache treatment"], about: "Dr. Omar Haddad is a neurologist experienced in evaluating headaches, dizziness, memory concerns, nerve disorders, and other neurological symptoms. He uses a careful step-by-step assessment to understand how symptoms affect daily life and explains every diagnostic option clearly. His goal is to provide accurate answers and a practical plan for treatment and follow-up." },
  { id: "fake-005", name: "Nora El Idrissi", first_name: "Nora", last_name: "El Idrissi", specialty: "Gynecology", experienceYears: "10", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-22T13:45:00", languages: ["Arabic", "French"], education: ["Gynecology Residency, Ibn Rochd University Hospital", "MD, Hassan II University", "Maternal Health, University of Montreal"], services: ["Women's health consultation", "Prenatal care"], about: "Dr. Nora El Idrissi offers respectful and comprehensive care for women's health at every stage of life. Her work includes routine gynecological consultations, prenatal monitoring, family planning, and support for common reproductive health concerns. She creates a private and welcoming environment where patients can ask questions openly and receive care tailored to their personal circumstances." },
  { id: "fake-006", name: "Adam Williams", first_name: "Adam", last_name: "Williams", specialty: "Orthopedics", experienceYears: "13", city: "Agadir", clinic: { city: "Agadir" }, nextAvailable: "2026-10-26T10:30:00", languages: ["English", "French"], education: ["MD, University of Oxford", "Orthopedic Surgery, University of Cambridge", "Sports Medicine, University of Edinburgh"], services: ["Joint consultation", "Sports injury treatment"], about: "Dr. Adam Williams is an orthopedic specialist focused on joint, bone, muscle, and sports-related injuries. He works with patients to understand the source of their pain and choose the most appropriate path, whether that involves rehabilitation, lifestyle changes, medication, or further treatment. He is committed to helping every patient regain mobility and return safely to the activities they value." },
  { id: "fake-007", name: "Leila Amrani", first_name: "Leila", last_name: "Amrani", specialty: "Ophthalmology", experienceYears: "8", city: "Rabat", clinic: { city: "Rabat" }, nextAvailable: "2026-10-21T17:00:00", languages: ["Arabic", "French", "English"], education: ["Ophthalmology Residency, Rabat Medical School", "MD, University of Casablanca", "Advanced Eye Care, University of Geneva"], services: ["Eye examination", "Vision correction"], about: "Dr. Leila Amrani provides complete eye care, including vision examinations, screening for common eye conditions, and guidance on corrective options. She combines careful clinical assessment with clear explanations so patients understand their results and next steps. Her practice emphasizes early detection, regular monitoring, and protecting vision over the long term." },
  { id: "fake-008", name: "Daniel Cohen", first_name: "Daniel", last_name: "Cohen", specialty: "Dentistry", experienceYears: "16", city: "Fes", clinic: { city: "Fes" }, nextAvailable: "2026-10-22T08:45:00", languages: ["French", "English"], education: ["Doctor of Dental Surgery, Paris Cité University", "Advanced Dentistry, University of Lyon", "Oral Health Research, University of Geneva"], services: ["Dental check-up", "Teeth cleaning"], about: "Dr. Daniel Cohen provides comfortable, preventive, and restorative dental care for children and adults. He focuses on regular examinations, good oral hygiene, and early treatment to prevent small problems from becoming serious ones. Patients can expect a calm consultation, an honest explanation of available options, and a treatment plan designed around their comfort and goals." },
  { id: "fake-009", name: "Maya Rossi", first_name: "Maya", last_name: "Rossi", specialty: "Psychiatry", experienceYears: "7", city: "Marrakesh", clinic: { city: "Marrakesh" }, nextAvailable: "2026-10-28T15:30:00", languages: ["Italian", "French", "English"], education: ["Psychiatry Residency, University of Milan", "MD, University of Bologna", "Mental Health Sciences, University of Paris"], services: ["Mental health consultation", "Therapy"], about: "Dr. Maya Rossi offers confidential psychiatric consultations for people experiencing stress, anxiety, low mood, sleep difficulties, and other mental health concerns. She takes a patient-centered approach that respects each person's story, priorities, and pace. Her care combines attentive listening, thoughtful assessment, and collaborative treatment planning in a supportive environment." },
  { id: "fake-010", name: "Karim Alaoui", first_name: "Karim", last_name: "Alaoui", specialty: "General Practice", experienceYears: "15", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-21T12:00:00", languages: ["Arabic", "French", "English"], education: ["MD, Casablanca Faculty of Medicine", "Family Medicine, University of Rabat", "Public Health, University of London"], services: ["General consultation", "Preventive care"], about: "Dr. Karim Alaoui is a general practitioner who provides accessible primary care for patients of different ages. His consultations cover routine health concerns, preventive check-ups, common illnesses, and ongoing health monitoring. He values continuity of care and takes the time to understand each patient's overall wellbeing rather than focusing only on a single symptom." },
  { id: "fake-011", name: "Emma Johnson", first_name: "Emma", last_name: "Johnson", specialty: "Endocrinology", experienceYears: "12", city: "Rabat", clinic: { city: "Rabat" }, nextAvailable: "2026-10-23T14:30:00", languages: ["English", "French"], education: ["MD, University of Cambridge", "Endocrinology Fellowship, University of Oxford", "Metabolic Medicine, University College London"], services: ["Diabetes consultation", "Hormone assessment"], about: "Dr. Emma Johnson specializes in diabetes, thyroid disorders, hormonal imbalances, and metabolic health. She helps patients understand their test results and how everyday habits, medication, and follow-up can work together. Her approach is practical and collaborative, with treatment plans that are explained clearly and adjusted as a patient's health changes." },
  { id: "fake-012", name: "Hassan Tazi", first_name: "Hassan", last_name: "Tazi", specialty: "Urology", experienceYears: "11", city: "Oujda", clinic: { city: "Oujda" }, nextAvailable: "2026-10-27T09:00:00", languages: ["Arabic", "French"], education: ["Urology Residency, Fez University Hospital", "MD, University of Casablanca", "Minimally Invasive Urology, University of Brussels"], services: ["Urology consultation", "Kidney stone treatment"], about: "Dr. Hassan Tazi provides discreet and comprehensive care for urinary, kidney, and men's health concerns. He evaluates symptoms carefully, discusses diagnostic results in accessible language, and considers both immediate relief and long-term prevention. His consultations are designed to give patients privacy, reassurance, and a clear understanding of their available treatment options." },
  { id: "fake-013", name: "Chloe Bernard", first_name: "Chloe", last_name: "Bernard", specialty: "Pulmonology", experienceYears: "10", city: "Tangier", clinic: { city: "Tangier" }, nextAvailable: "2026-10-22T11:15:00", languages: ["French", "English"], education: ["MD, Sorbonne University", "Pulmonology Residency, University of Paris", "Respiratory Medicine, University of Geneva"], services: ["Respiratory consultation", "Asthma treatment"], about: "Dr. Chloe Bernard is a pulmonologist dedicated to helping patients breathe more comfortably and manage respiratory conditions. She provides evaluations for asthma, persistent cough, shortness of breath, and other lung concerns. Her care includes education about triggers, treatment options, and practical strategies that help patients feel more confident managing their respiratory health." },
  { id: "fake-014", name: "Samir Berrada", first_name: "Samir", last_name: "Berrada", specialty: "Gastroenterology", experienceYears: "14", city: "Fes", clinic: { city: "Fes" }, nextAvailable: "2026-10-22T16:00:00", languages: ["Arabic", "French"], education: ["Gastroenterology Residency, Hassan II University", "MD, University of Rabat", "Advanced Endoscopy, University of Barcelona"], services: ["Digestive consultation", "Endoscopy"], about: "Dr. Samir Berrada treats digestive health concerns including abdominal discomfort, reflux, bowel changes, and liver-related conditions. He combines detailed history-taking with appropriate testing to identify the cause of symptoms and avoid unnecessary procedures. Patients receive clear explanations and a structured plan for treatment, monitoring, and future prevention." },
  { id: "fake-015", name: "Lina Haddou", first_name: "Lina", last_name: "Haddou", specialty: "Rheumatology", experienceYears: "9", city: "Agadir", clinic: { city: "Agadir" }, nextAvailable: "2026-10-26T13:00:00", languages: ["Arabic", "French", "English"], education: ["MD, Agadir Faculty of Medicine", "Rheumatology Residency, University of Casablanca", "Autoimmune Disease Research, University of Amsterdam"], services: ["Joint pain consultation", "Arthritis treatment"], about: "Dr. Lina Haddou specializes in joint pain, arthritis, autoimmune diseases, and conditions affecting the muscles and bones. She works with patients to identify patterns in their symptoms and develop a long-term plan that supports movement and quality of life. Her consultations include careful evaluation, education, and regular follow-up when ongoing care is needed." },
  { id: "fake-016", name: "Thomas Green", first_name: "Thomas", last_name: "Green", specialty: "Oncology", experienceYears: "17", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-28T10:00:00", languages: ["English", "French"], education: ["Oncology Fellowship, University of Toronto", "MD, McGill University", "Cancer Research, University of British Columbia"], services: ["Cancer consultation", "Treatment follow-up"], about: "Dr. Thomas Green provides oncology consultations focused on careful evaluation, treatment planning, and ongoing support. He believes patients should receive clear information about their diagnosis and choices at every stage of care. By working closely with patients and their healthcare teams, he aims to provide coordinated treatment and compassionate follow-up throughout the journey." },
  { id: "fake-017", name: "Salma Naciri", first_name: "Salma", last_name: "Naciri", specialty: "ENT", experienceYears: "8", city: "Rabat", clinic: { city: "Rabat" }, nextAvailable: "2026-10-21T09:15:00", languages: ["Arabic", "French"], education: ["ENT Residency, Rabat University Hospital", "MD, Mohammed VI University", "Audiology and ENT, University of Bordeaux"], services: ["ENT consultation", "Hearing assessment"], about: "Dr. Salma Naciri is an ENT specialist caring for concerns involving the ears, nose, throat, sinuses, hearing, and balance. She provides detailed assessments and explains findings in a way that is easy to understand. Her goal is to offer effective treatment while helping patients prevent recurring symptoms and maintain comfortable everyday communication and breathing." },
  { id: "fake-018", name: "Hugo Petit", first_name: "Hugo", last_name: "Petit", specialty: "Radiology", experienceYears: "13", city: "Marrakesh", clinic: { city: "Marrakesh" }, nextAvailable: "2026-10-23T08:30:00", languages: ["French", "English"], education: ["Radiology Residency, Lyon Medical School", "MD, University of Montpellier", "Medical Imaging, University of Zurich"], services: ["Medical imaging", "Ultrasound"], about: "Dr. Hugo Petit is a radiologist who provides accurate and carefully interpreted medical imaging services. He works with referring doctors to select the most appropriate examination and pays close attention to the details that support a reliable diagnosis. He also makes sure patients understand what to expect during their imaging appointment." },
  { id: "fake-019", name: "Aya Mansouri", first_name: "Aya", last_name: "Mansouri", specialty: "Nephrology", experienceYears: "10", city: "Tangier", clinic: { city: "Tangier" }, nextAvailable: "2026-10-27T15:45:00", languages: ["Arabic", "French"], education: ["Nephrology Residency, Tangier University Hospital", "MD, University of Rabat", "Kidney Care Research, University of Copenhagen"], services: ["Kidney consultation", "Dialysis follow-up"], about: "Dr. Aya Mansouri specializes in kidney health, blood pressure management, chronic kidney disease, and dialysis follow-up. She helps patients understand how their kidneys affect overall health and what steps can protect kidney function. Her care emphasizes early detection, regular monitoring, and practical guidance that supports patients over the long term." },
  { id: "fake-020", name: "Bilal Chraibi", first_name: "Bilal", last_name: "Chraibi", specialty: "Sports Medicine", experienceYears: "12", city: "Casablanca", clinic: { city: "Casablanca" }, nextAvailable: "2026-10-22T10:15:00", languages: ["Arabic", "French", "English"], education: ["Sports Medicine Fellowship, Casablanca University", "MD, University of Rabat", "Exercise Science, University of Lausanne"], services: ["Sports injury consultation", "Rehabilitation planning"], about: "Dr. Bilal Chraibi is a sports medicine specialist who helps active people recover from injuries and return to movement safely. He evaluates the demands of each patient's work, training, or daily activities before creating a personalized recovery plan. His approach combines injury treatment, rehabilitation guidance, prevention strategies, and education to support lasting performance and confidence." },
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

/** Return local search options while the backend endpoint is unavailable. */
export const getDoctorSearchOptions =
  async (): Promise<DoctorSearchOptions> => ({
    specialities: [
      "Cardiology",
      "Dermatology",
      "Pediatrics",
      "Neurology",
      "Dentistry",
      "General Practice",
    ],
    cities: ["Casablanca", "Rabat", "Marrakesh", "Tangier", "Fes", "Agadir"],
  });


