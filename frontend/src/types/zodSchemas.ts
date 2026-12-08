import * as z from "zod";

// login schema
export const loginFormSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must more than 8 characters")
    .max(50, "Password must less than 50 characters"),
});

export type LoginSchema = z.infer<typeof loginFormSchema>;

export const defaultValues: LoginSchema = {
  email: "",
  password: "",
};

// register schema
export const registerFormSchema = z
  .object({
    firstName: z.string().min(1, "Fisrt name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.email("Enter a valid email address"),
    phone: z
      .string()
      .refine(
        (value) => value === "" || /^\d{10,}$/.test(value),
        "Enter a valid phone number",
      )
      .optional(),
    password: z
      .string()
      .min(8, "Password must more than 8 characters")
      .max(50, "Password must less than 50 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type registerSchema = z.infer<typeof registerFormSchema>;

// forgot password schema
export const forgotPasswordFormSchema = z.object({
  email: z.email("Please enter a valid email address"),
});

export type ForgotPasswordSchema = z.infer<typeof forgotPasswordFormSchema>;

// reset password
export const resetPasswordFormSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must more than 8 characters")
      .max(50, "Password must less than 50 characters"),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords don't match",
    path: ["confirmNewPassword"],
  });

export type ResetPasswordSchema = z.infer<typeof resetPasswordFormSchema>;

// verify 2fa
export const verifyOtpFormSchema = z.object({
  code: z
    .string()
    .length(6, "Enter all 6 digits")
    .regex(/^\d{6}$/, "The code must contain only digits"),
});

export type VerifyOtpSchema = z.infer<typeof verifyOtpFormSchema>;

export const clinicFormSchema = z.object({
  name: z.string().trim().min(1, "Clinic name is required").max(100),
  description: z
    .string()
    .trim()
    .min(1, "Clinic description is required")
    .max(1000),
  phone: z
    .string()
    .regex(/^\d{10,}$/, "Enter a valid phone number, e.g. 0612345678"),
  city_id: z.uuid("Select a valid city"),
  address: z.string().trim().min(1, "Clinic address is required"),
  specialtyIds: z.array(z.string()).min(1, "Select at least one specialty"),
  logo: z
    .instanceof(File, { message: "Please upload a file." })
    .refine((file) => file.size <= 2 * 1024 * 1024, `Max file size is 2MB.`)
    .refine(
      (file) => ["image/jpeg", "image/png"].includes(file.type),
      "Only .jpg, .png and formats are supported.",
    )
    .nullish(),
  website: z
    .union([
      z.literal(""),
      z.url({
        protocol: /^https?$/,
        error: "Enter a valid URL starting with http:// or https://",
      }),
    ])
    .optional(),
});

export type clinicFormSchemaType = z.infer<typeof clinicFormSchema>;

export const staffFormSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(50),
  last_name: z.string().trim().min(1, "Last name is required").max(50),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
  role: z.enum(["doctor", "reception_employe"], "Please select a valid role"),
});

export type staffFormSchemaType = z.infer<typeof staffFormSchema>;

export const staffUpdtaeFormSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(50),
  last_name: z.string().trim().min(1, "Last name is required").max(50),
  email: z.string().email("Please enter a valid email address"),
});

export type staffUpdtaeFormSchemaType = z.infer<typeof staffUpdtaeFormSchema>;

export const settingsFormSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(50),
  last_name: z.string().trim().min(1, "Last name is required").max(50),
  phone: z
    .string()
    .regex(/^\d{10,}$/, "Enter a valid phone number, e.g. 0612345678"),
  cin: z.string().regex(/^[A-Za-z0-9]+$/, "CIN must contain only letters and digits"),
  picture: z.instanceof(File).optional(),
  email: z.string().email("Please enter a valid email address"),
  photo: z
    .instanceof(File, { message: "Please upload a file." })
    .refine((file) => file.size <= 2 * 1024 * 1024, `Max file size is 2MB.`)
    .refine(
      (file) => ["image/jpeg", "image/png"].includes(file.type),
      "Only .jpg, .png and formats are supported.",
    )
    .nullish(),
});

export type settingsFormSchemaType = z.infer<typeof settingsFormSchema>;

export const changePasswordFormSchema = z.object({
  currentPassword: z.string().min(1, "Old password is required"),
  newPassword: z.string().min(8, "At least 8 characters"),
});

export type changePasswordFormSchemaType = z.infer<typeof changePasswordFormSchema>;
const optionalPhone = z
  .string()
  .regex(/^(\+?\d{10,15})?$/, "Phone must contain 10 to 15 digits (optional +)");

export const patientSettingsSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(50, "First name is too long"),
  lastName: z.string().min(1, "Last name is required").max(50, "Last name is too long"),
  phone: optionalPhone,
  emergencyContactPhone: optionalPhone,
  cin: z.string().regex(/^[A-Za-z0-9]*$/, "CIN must contain only letters and digits"),
  address: z.string().max(200, "Address is too long (max 200 characters)"),
});

const medicalText = z.string().max(1000, "Each medical field is limited to 1000 characters");

export const medicalSettingsSchema = z.object({
  blood_type: z.enum(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", ""]),
  allergies: medicalText,
  medical_history: medicalText,
  chronic_conditions: medicalText,
  current_medications: medicalText,
  emergency_medical_notes: medicalText,
});

export const ProfileSuperUserSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(50),
  last_name: z.string().trim().min(1, "Last name is required").max(50),
  email: z.string().email("Please enter a valid email address"),
  photo: z
    .instanceof(File, { message: "Please upload a file." })
    .refine((file) => file.size <= 2 * 1024 * 1024, `Max file size is 2MB.`)
    .refine(
      (file) => ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(file.type),
      "Only .png, .jpg, .jpeg and .webp formats are supported.",
    )
    .nullish(),
});

export type ProfileSuperUserSchemaType = z.infer<typeof ProfileSuperUserSchema>;

export const clinicRequestSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(50, "First name is too long"),
  last_name: z.string().trim().min(1, "Last name is required").max(50, "Last name is too long"),
  email: z.email("Enter a valid email address").max(254),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\+?\d{10,15}$/.test(v), "Enter 10 to 15 digits (optional +)"),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters")
    .max(2000, "Message is too long (max 2000 characters)"),
});

const resultText = z.string().trim().max(2000, "Max 2000 characters");

export const resultSchema = z
  .object({
    symptoms: resultText,
    diagnosis: resultText,
    treatment: resultText,
    prescription: resultText,
    recommendations: resultText,
    lab_tests_requested: resultText,
    follow_up_required: z.boolean(),
    follow_up_date: z.string(),
    file: z
      .instanceof(File)
      .refine((file) => file.size <= 10 * 1024 * 1024, "Max file size is 10MB")
      .refine(
        (file) => ["application/pdf", "image/jpeg", "image/png"].includes(file.type),
        "Only PDF, JPG and PNG files are allowed",
      )
      .optional(),
  })
  .refine((data) => !data.follow_up_required || data.follow_up_date !== "", {
    message: "Please choose a follow-up date",
    path: ["follow_up_date"],
  });

export type ResultSchema = z.infer<typeof resultSchema>;


export type ClinicRequestSchema = z.infer<typeof clinicRequestSchema>;

export const ProfileDoctorUserSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(50),
  last_name: z.string().trim().min(1, "Last name is required").max(50),
  email: z.string().email("Please enter a valid email address"),
  about: z.string().max(200, "About is too long (max 200 characters)"),
    phone: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\+?\d{10,15}$/.test(v), "Enter 10 to 15 digits (optional +)"),
  photo: z
    .instanceof(File, { message: "Please upload a file." })
    .refine((file) => file.size <= 2 * 1024 * 1024, `Max file size is 2MB.`)
    .refine(
      (file) => ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(file.type),
      "Only .png, .jpg, .jpeg and .webp formats are supported.",
    )
    .nullish(),
    cin: z.string().regex(/^[A-Za-z0-9]*$/, "CIN must contain only letters and digits"),
    education: z.string().max(200, "Education is too long (max 200 characters)"),
    specialtyId: z.string().uuid("Specialty ID must be a valid UUID"),
    languages: z.string().max(200, "Languages is too long (max 200 characters)"),

});

export type ProfileDoctorUserSchemaType = z.infer<typeof ProfileDoctorUserSchema>;