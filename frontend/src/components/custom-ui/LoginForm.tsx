import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { getErrorMessage } from "../../services/authService.js";

import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field.js";
import { Input } from "../ui/input.js";
import { useForm } from "react-hook-form";
import {
  defaultValues,
  loginFormSchema,
  type LoginSchema,
} from "@/types/zodSchemas.js";
import { zodResolver } from "@hookform/resolvers/zod";
import { Spinner } from "../ui/spinner.js";
import { toast } from "react-toastify";
import { Button } from "../ui/button.js";
import { useAuth } from "@/context/useAuth.js";
import { useState } from "react";

export default function LoginForm() {

  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginFormSchema),
    defaultValues,
  });

  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleClickGoogleButton = async () => {
    window.location.href = "/api/auth/google";
  };

  const onSubmit = async (data: LoginSchema) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      const response = await login(data);

      if (response && response.requires2FA) {
        navigate("/verify-2fa", {
          state: { tempToken: response.tempToken },
        });
        return;
      }
      toast.success("login successfly");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <section className="w-full  max-w-87.5 justify-self-center lg:justify-self-start">
      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-500">
        Welcome back
      </p>
      <h1 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight text-[#0B1B3F]">
        Log in to <span className="text-blue-600">ClinicFlow</span>
      </h1>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
        Manage your patients, appointments and clinic in one easy platform.
      </p>

      <div className=" mt-5 space-y-3.5 rounded-[22px] border border-slate-100 bg-white p-5.5 shadow-[0_8px_30px_-12px_rgba(30,90,200,0.15)]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="gap-4">
            {searchParams.get("error") === "google_conflict" && (
              <FieldError>
                This email is already in use. Sign in with your original account
                or use Forgot password to recover access.
              </FieldError>
            )}
            <Field className="gap-1.5">
              <FieldLabel className="text-[11px] font-semibold">
                Email address
              </FieldLabel>
              <Input
                {...register("email")}
                aria-invalid={!!errors.email}
                placeholder="Enter your email"
                className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
              />
              {errors.email && <FieldError>{errors.email.message}</FieldError>}
            </Field>
            <Field className="gap-1.5">
              <div className="flex justify-between">
                <FieldLabel
                  htmlFor="password"
                  className="text-[11px] font-semibold"
                >
                  Password
                </FieldLabel>
                <Link
                  className="font-semibold text-blue-500 text-[11px]"
                  to="/forgot-password"
                >
                  Forgot password?
                </Link>
              </div>
              {/* <Input
                {...register("password")}
                aria-invalid={!!errors.password}
                placeholder="Enter your password"
                className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
              /> */}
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
          </FieldGroup>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-4 h-10 text-[13px] rounded-xl bg-blue-600/95 transition-colors hover:bg-blue-700"
          >
            {isSubmitting ? <Spinner className="size-4.5" /> : "Log in"}
            {!isSubmitting && <ArrowRight className="size-3.75" />}
          </Button>
        </form>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />
          or continue with
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <Button
          onClick={handleClickGoogleButton}
          className="flex h-10 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-[#0B1B3F] transition hover:bg-slate-50"
        >
          <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full border-[1.5px] border-blue-600 text-[10px] font-bold text-blue-600">
            G
          </span>
          Continue with Google
        </Button>
      </div>

      <p className="mt-4 text-center text-[13px] text-slate-500">
        New to ClinicFlow?
        <Link
          className="font-semibold text-blue-600 hover:underline"
          to="/register"
        >
          {" "}
          Create an account
        </Link>
      </p>
    </section>
  );
}
