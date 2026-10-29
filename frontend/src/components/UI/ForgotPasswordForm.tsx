import { useState } from "react";
import { Mail, MailCheck, ArrowLeft, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/useAuth";
import { useForm } from "react-hook-form";
import { forgotPasswordFormSchema, type ForgotPasswordSchema } from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { Link } from "react-router-dom";
import { getErrorMessage } from "@/services/authService";
import { toast } from "react-toastify";



export default function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);

  const {register, handleSubmit, getValues ,formState : {errors, isSubmitting}} = useForm<ForgotPasswordSchema>({
    resolver : zodResolver(forgotPasswordFormSchema),
    defaultValues : { 
      email : '',
    }
  });

  const {forgotPassword} = useAuth();
  
  const onSubmit = async (data : ForgotPasswordSchema) => {
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      await forgotPassword(data.email.trim());
      setSent(true);
    }catch(error) {
      toast.error(getErrorMessage(error));
    }
  }
  if (sent) {
    return (
      <>
      <div className="rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-[0_10px_36px_-14px_rgba(30,90,200,0.18)]">
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
        >
          <MailCheck size={24} />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[#0B1B3F]">Check your email</h2>
      <div className="mt-2 text-sm leading-relaxed text-slate-500">
        If an account exists for <span className="font-semibold text-[#0B1B3F]">{getValues('email')}</span>,
        we've sent a link to reset your password. The link expires soon, so use it right away.
      </div>
      <Link to="/login" 
        className="flex items-center justify-center gap-1.5 font-semibold mt-4  text-sm text-blue-600 hover:underline"><ArrowLeft size={16} /> Back to log in
      </Link>
      </div>
      </>
    );
  }


  return (
    <section>
      <p className="text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
        Account recovery
      </p>
      <h1 className="mt-2.5 text-4xl font-extrabold leading-[1.15] tracking-tight text-[#0B1B3F]">
        Forgot your <span className="text-blue-600">password?</span>
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-500">
        Enter your email and we'll send you a link to reset it.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-[18px] rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_10px_36px_-14px_rgba(30,90,200,0.18)]"
      >

          <Field className="gap-1.5">
              <FieldLabel className="text-[11px] font-semibold">
                Email address
              </FieldLabel>
              
              <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"/>
              <Input
                {...register("email")}
                aria-invalid={!!errors.email}
                placeholder="Enter your email"
                className="h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-10 placeholder:text-slate-400 text-[13px] text-slate-800 transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100"
              />

              </div>
              {errors.email && <FieldError>{errors.email.message}</FieldError>}
          </Field>
        <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-4 h-10 text-[13px] rounded-xl bg-blue-600/95 transition-colors hover:bg-blue-700"
          >
            {isSubmitting ? <Spinner className="size-4.5" /> : "Send reset link"}
            {!isSubmitting && <ArrowRight className="size-3.75" />}
        </Button>
      </form>

      <Link to="/login" 
        className="flex items-center justify-center gap-1.5 font-semibold mt-5  text-sm text-blue-600 hover:underline"><ArrowLeft size={16} /> Back to log in
      </Link>
    </section>
  );
}