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
