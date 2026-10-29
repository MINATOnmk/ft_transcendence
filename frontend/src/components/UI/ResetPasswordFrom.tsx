import { useState } from "react";
import { Eye, EyeOff, ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { useAuth } from "@/context/useAuth";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { resetPasswordFormSchema, type ResetPasswordSchema } from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import type { ResetPasswordCredentials } from "@/types/auth";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/services/authService";




export default function ResetPasswordForm() {

  const {register, handleSubmit, formState : {errors, isSubmitting}} = useForm<ResetPasswordSchema>({
    resolver : zodResolver(resetPasswordFormSchema),
    defaultValues : {
      newPassword : '',
      confirmNewPassword : '',
    }
  });

  // The emailed link should look like: /reset-password?token=XXXX
  const tokenFromUrl = new URLSearchParams(window.location.search).get("token");

  const [showPassword, setShowPassword] = useState(false);
  const [done, setDone] = useState(false);

  const {resetPassword} = useAuth();

  if (!tokenFromUrl) {
    return (

        <div className="rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-[0_10px_36px_-14px_rgba(30,90,200,0.18)]">
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-orange-600"
          >
          <AlertTriangle size={24} />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[#0B1B3F]">Invalid reset link</h2>
      <div className="mt-2 text-sm leading-relaxed text-slate-500">
         This link is missing or has expired. Request a new one to continue.
      </div>
      <Link to="/forgot-password" 
        className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-[14px] bg-blue-600 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700"> Request a new link
      </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-[0_10px_36px_-14px_rgba(30,90,200,0.18)]">
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
          >
          <CheckCircle2 size={24} />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[#0B1B3F]">Password updated</h2>
      <div className="mt-2 text-sm leading-relaxed text-slate-500">
         Your password has been changed. You can now log in with your new password.
      </div>
      <Link to="/login" 
        className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-[14px] bg-blue-600/95 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700"> Log in <ArrowRight size={16} />
      </Link>
        </div>
    );
  }

  const onSubmit = async (data : ResetPasswordSchema) => {
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      const resetPasswordData : ResetPasswordCredentials = {
        newPassword : data.newPassword,
        token : tokenFromUrl,
      };
      await resetPassword(resetPasswordData);
      toast.success("password reset successfly");
      setDone(true);
    }catch(error) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <section>
      <p className="text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
        Account recovery
      </p>
      <h1 className="mt-2.5 text-4xl font-extrabold leading-[1.15] tracking-tight text-[#0B1B3F]">
        Set a new <span className="text-blue-600">password</span>
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-500">
        Choose a password with at least 8 characters.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-[18px] rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_10px_36px_-14px_rgba(30,90,200,0.18)]"
      >

      <Field className="gap-1.5">
              <FieldLabel className="text-[11px] font-semibold">
                New password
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
            <EyeOff className="size-4" />
          ) : (
            <Eye className="size-4" />
          )}
        </button>

              <Input
                {...register("newPassword")}
                aria-invalid={!!errors.newPassword}
                type={showPassword ? "password" : "text"}
                placeholder="New password"
                className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
              />
              </div>
              {errors.newPassword && <FieldError>{errors.newPassword.message}</FieldError>}
         </Field>
      <Field className="gap-1.5">
              <FieldLabel className="text-[11px] font-semibold">
                Confirm new password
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
            <EyeOff className="size-4" />
          ) : (
            <Eye className="size-4" />
          )}
        </button>

              <Input
                {...register("confirmNewPassword")}
                aria-invalid={!!errors.confirmNewPassword}
                type={showPassword ? "password" : "text"}
                placeholder="Confirm new password"
                className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
              />
              </div>
              {errors.confirmNewPassword && <FieldError>{errors.confirmNewPassword.message}</FieldError>}
         </Field>

        <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-4 h-12 text-[13px] rounded-xl bg-blue-600/95 transition-colors hover:bg-blue-700"
          >
            {isSubmitting ? <Spinner className="size-4.5" /> : "Reset password"}
            {!isSubmitting && <ArrowRight size={16} />}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        Remembered it?{" "}
          <Link to="/login" className="font-semibold text-blue-600 hover:underline">Log in</Link>
      </p>
    </section>
  );
}
