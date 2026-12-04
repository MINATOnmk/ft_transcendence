import AuthLayout from "@/components/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/context/useAuth";
import { getErrorMessage } from "@/services/authService";
import { verifyOtpFormSchema, type VerifyOtpSchema } from "@/types/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


const InputOTPSlotStyle = "h-[60px] w-full rounded-[14px] border border-slate-200 bg-[#F5F8FF] text-center text-2xl font-bold text-[#0B1B3F] shadow-none transition  data-[active=true]:border-blue-600 data-[active=true]:bg-white  data-[active=true]:ring-4  data-[active=true]:ring-blue-100"

export default function TwoFactorPage() {

    const {control ,handleSubmit, formState : {errors, isSubmitting}} = useForm<VerifyOtpSchema>({
      resolver : zodResolver(verifyOtpFormSchema),
      defaultValues : {
        code : ""
      }
    })

    const navigate = useNavigate();

    const { verifyTwoFactor } = useAuth();
    
    const location = useLocation();

    const tempToken =
      location.state?.tempToken ??
      new URLSearchParams(location.hash.slice(1)).get("tempToken");

    const onSubmit = async (data : VerifyOtpSchema) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
        try {
          await verifyTwoFactor(data.code, tempToken)
          toast.success("login successfly");
          navigate("/dashboard", { replace: true });
        }catch (error) {
          toast.error(getErrorMessage(error));
        }
    }

    if (!tempToken) {
        return <Navigate to="/login" replace />;
    }
    const isError = errors.code ?  "border-red-400 bg-white" : "";
    return (
      <AuthLayout>
        <section>
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
        <ShieldCheck size={24} />
          </div>
        <p className="mt-5 text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
          Two-factor authentication
        </p>
        <h1 className="mt-2.5 text-4xl font-extrabold leading-[1.15] tracking-tight text-[#0B1B3F]">
          Verify it's <span className="text-blue-600">you</span>
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-slate-500">
          Enter the 6-digit verification code to finish logging in.
        </p>
        <div className="w-full bg-white h-60 rounded-2xl shadow-md mt-8 p-8">
          <p className="text-sm font-medium text-[#0B1B3F]">
            Verification code
          </p>
          <div className="mt-2.5">
            <form onSubmit={handleSubmit(onSubmit)}>
              <Controller 
                name="code"
                control={control}
                render={({field}) => (
                  <InputOTP id="digits-only" maxLength={6} 
                    pattern={REGEXP_ONLY_DIGITS} 
                    value={field.value}
                    onChange={field.onChange} 
                    disabled={isSubmitting}
                  >
                    <InputOTPGroup className="flex justify-between gap-2.5 w-full">
                      <InputOTPSlot index={0} className={`${InputOTPSlotStyle} + ${isError} `} />
                      <InputOTPSlot index={1} className={`${InputOTPSlotStyle} + ${isError}`}/>
                      <InputOTPSlot index={2} className={`${InputOTPSlotStyle} + ${isError}`}/>
                      <InputOTPSlot index={3} className={`${InputOTPSlotStyle} + ${isError}`}/>
                      <InputOTPSlot index={4} className={`${InputOTPSlotStyle} + ${isError}`}/>
                      <InputOTPSlot index={5} className={`${InputOTPSlotStyle} + ${isError}`}/>
                    </InputOTPGroup>
                  </InputOTP>
                )
              }
              />
                  {errors.code && (
              <p className="mt-2 text-sm text-red-500" role="alert">
              {errors.code.message}
            </p>
          )}
            <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-6 h-12 text-[13px] rounded-xl bg-blue-600/95 transition-colors hover:bg-blue-700"
          >
            {isSubmitting ? <Spinner className="size-4.5" /> : "Verify"}
            {!isSubmitting && <ArrowRight size={14} />}
          </Button>

            </form>
          </div>
        </div>

                <p className="mt-5 text-center text-sm">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:underline"
        >
          <ArrowLeft size={16} /> Back to log in
        </Link>
      </p>

        </section>
      </AuthLayout>
  );
}
