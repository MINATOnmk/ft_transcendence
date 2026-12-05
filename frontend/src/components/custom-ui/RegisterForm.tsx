import { useState } from "react";
import { Mail, Phone, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../../services/authService.js";
import { useAuth } from "@/context/useAuth.js";
import { Field, FieldError, FieldLabel } from "../ui/field.js";
import { Input } from "../ui/input.js";
import { useForm } from "react-hook-form";
import { registerFormSchema, type registerSchema } from "@/types/zodSchemas.js";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button.js";
import { Spinner } from "../ui/spinner.js";
import { toast } from "react-toastify";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [checkboxChecked, setcheckboxChecked] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<registerSchema>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      phone: undefined,
      password: "",
      confirmPassword: "",
    },
  });

  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const handleClickGoogleButton = async () => {
    window.location.href = "/api/auth/google";
  };

  const onSubmit = async (data: registerSchema) => {
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      const { confirmPassword, ...registerData } = data;
      console.log(confirmPassword); // just to delete the error from confirmPassword
      await registerUser(registerData);
      toast.success("register successfly");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <section className="w-full max-w-100 justify-self-center lg:justify-self-start">
      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-500">
        Get started
      </p>
      <h1 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight text-[#0B1B3F]">
        Create your <span className="text-blue-600">account</span>
      </h1>
      <p className="mt-2 text-[13px] text-slate-500">
        Sign up in a minute. No phone calls, no waiting lines.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-5 space-y-4 rounded-[22px] border border-slate-100 bg-white p-5.5 shadow-[0_8px_30px_-12px_rgba(30,90,200,0.15)]"
      >
        <div className="flex gap-x-4">
          <Field className="gap-1.5">
            <FieldLabel className="text-[11px] font-semibold">
              First name
            </FieldLabel>
            <Input
              {...register("firstName")}
              aria-invalid={!!errors.firstName}
              placeholder="First name"
              className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
            />
            {errors.firstName && (
              <FieldError>{errors.firstName.message}</FieldError>
            )}
          </Field>
          <Field className="gap-1.5">
            <FieldLabel className="text-[11px] font-semibold">
              Last name
            </FieldLabel>
            <Input
              {...register("lastName")}
              aria-invalid={!!errors.lastName}
              placeholder="Last name"
              className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
            />
            {errors.lastName && (
              <FieldError>{errors.lastName.message}</FieldError>
            )}
          </Field>
        </div>
        <Field className="gap-1.5">
          <FieldLabel className="text-[11px] font-semibold">
            Email address
          </FieldLabel>

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              {...register("email")}
              aria-invalid={!!errors.email}
              placeholder="Enter your email"
              className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
            />
          </div>
          {errors.email && <FieldError>{errors.email.message}</FieldError>}
        </Field>

        <Field className="gap-1.5">
          <FieldLabel className="text-[11px] font-semibold">Phone</FieldLabel>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              {...register("phone")}
              aria-invalid={!!errors.phone}
              placeholder="Your phone number"
              className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
            />
          </div>
          {errors.phone && <FieldError>{errors.phone.message}</FieldError>}
        </Field>

        {/* <div className="grid grid-cols-2 gap-3"> */}

        <Field className="gap-1.5">
          <FieldLabel className="text-[11px] font-semibold">
            Password
          </FieldLabel>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className=" absolute right-3 top-1/2
                     -translate-y-1/2
                     text-muted-foreground
                     hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <Eye className="size-4" />
              ) : (
                <EyeOff className="size-4" />
              )}
            </button>

            <Input
              {...register("password")}
              aria-invalid={!!errors.password}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
            />
          </div>
          {errors.password && (
            <FieldError>{errors.password.message}</FieldError>
          )}
        </Field>
        <Field className="gap-1.5">
          <FieldLabel className="text-[11px] font-semibold">
            Confirm password
          </FieldLabel>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className=" absolute right-3 top-1/2
                     -translate-y-1/2
                     text-muted-foreground
                     hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <Eye className="size-4" />
              ) : (
                <EyeOff className="size-4" />
              )}
            </button>
            <Input
              {...register("confirmPassword")}
              aria-invalid={!!errors.confirmPassword}
              type={showPassword ? "text" : "password"}
              placeholder="Confirm password"
              className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
            />
          </div>
          {errors.confirmPassword && (
            <FieldError>{errors.confirmPassword.message}</FieldError>
          )}
        </Field>

        {/* </div> */}

        <div>
          <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-slate-600">
            <input
              type="checkbox"
              checked={checkboxChecked}
              onClick={() => setcheckboxChecked(!checkboxChecked)}
              // onChange={(e) => {}}
              className="h-3.5 w-3.5 shrink-0 rounded border-slate-300 accent-blue-600"
            />
            <span>
              I agree to the{" "}
              <Link to="/terms-of-service" className="font-medium text-blue-600 hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="/privacy-policy" className="font-medium text-blue-600 hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {/* {errors.agreed && <p className="mt-1 text-xs text-red-500">{errors.agreed}</p>} */}
        </div>
        <Button
          type="submit"
          disabled={isSubmitting || !checkboxChecked}
          className="w-full mt-4 h-10 text-[13px] rounded-xl bg-blue-600/95 transition-colors hover:bg-blue-700"
        >
          {isSubmitting ? <Spinner className="size-4.5" /> : "Create account"}
          {!isSubmitting && <ArrowRight className="size-3.75" />}
        </Button>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />
          or sign up with
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <button
          type="button"
          onClick={handleClickGoogleButton}
          className="flex h-10 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-[#0B1B3F] transition hover:bg-slate-50"
        >
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px] border-blue-600 text-[10px] font-bold text-blue-600">
            G
          </span>
          Continue with Google
        </button>
      </form>

      <p className="mt-4 text-center text-[13px] text-slate-500">
        Already have an account?{" "}
        <Link
          className="font-semibold text-blue-600 hover:underline"
          to="/login"
        >
          {" "}
          Log in
        </Link>
      </p>
    </section>
  );
}
