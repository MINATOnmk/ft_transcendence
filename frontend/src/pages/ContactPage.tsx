import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { LuHospital, LuKeyRound, LuSend, LuShieldCheck, LuUserPlus } from "react-icons/lu";
import api from "@/APIs/api";
import { getErrorMessage } from "@/services/authService";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { clinicRequestSchema, type ClinicRequestSchema } from "@/types/zodSchemas";

type ContactType = "clinic_request" | "report";

const inputClass =
  "h-9.5 rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 text-[13px] focus:bg-white";

const STEPS = [
  {
    icon: <LuUserPlus />,
    title: "Send a request",
    text: "Tell us who you are and how to reach you.",
  },
  {
    icon: <LuKeyRound />,
    title: "Get your account",
    text: "Our team creates your clinic admin account and sends you the login details by email.",
  },
  {
    icon: <LuHospital />,
    title: "Create your clinic",
    text: "Log in, then add your clinic, working hours and staff yourself.",
  },
];

function ContactForm({ type }: { type: ContactType }) {
  const isRequest = type === "clinic_request";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ClinicRequestSchema>({
    resolver: zodResolver(clinicRequestSchema),
    defaultValues: { first_name: "", last_name: "", email: "", phone: "", message: "" },
  });

  const onSubmit = async (values: ClinicRequestSchema) => {
    try {
      await api.post("/contact", { type, ...values });
      reset();
      toast.success(
        isRequest
          ? "Request sent! We will email you your login details."
          : "Report sent! Thanks, our team will look into it.",
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup className="gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field className="gap-1.5">
            <FieldLabel htmlFor="first_name" className="text-[11px] font-semibold">
              First name
            </FieldLabel>
            <Input id="first_name" placeholder="First name" className={inputClass} {...register("first_name")} />
            {errors.first_name && <FieldError>{errors.first_name.message}</FieldError>}
          </Field>

          <Field className="gap-1.5">
            <FieldLabel htmlFor="last_name" className="text-[11px] font-semibold">
              Last name
            </FieldLabel>
            <Input id="last_name" placeholder="Last name" className={inputClass} {...register("last_name")} />
            {errors.last_name && <FieldError>{errors.last_name.message}</FieldError>}
          </Field>
        </div>

        <Field className="gap-1.5">
          <FieldLabel htmlFor="email" className="text-[11px] font-semibold">
            Email address
          </FieldLabel>
          <Input id="email" type="email" placeholder="you@example.com" className={inputClass} {...register("email")} />
          {errors.email && <FieldError>{errors.email.message}</FieldError>}
        </Field>

        {isRequest && (
          <Field className="gap-1.5">
            <FieldLabel htmlFor="phone" className="text-[11px] font-semibold">
              Phone number <span className="font-normal text-slate-400">(optional)</span>
            </FieldLabel>
            <Input id="phone" type="tel" placeholder="0612345678" className={inputClass} {...register("phone")} />
            {errors.phone && <FieldError>{errors.phone.message}</FieldError>}
          </Field>
        )}

        <Field className="gap-1.5">
          <FieldLabel htmlFor="message" className="text-[11px] font-semibold">
            Message
          </FieldLabel>
          <Textarea
            id="message"
            rows={5}
            placeholder={
              isRequest
                ? "Tell us a little about you and your clinic."
                : "What happened? Which page were you on, and what did you expect?"
            }
            className={`${inputClass} h-auto min-h-28 py-2.5`}
            {...register("message")}
          />
          {errors.message && <FieldError>{errors.message.message}</FieldError>}
        </Field>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 w-full rounded-xl bg-blue-600 text-[13px] hover:bg-blue-700"
        >
          {isSubmitting ? <Spinner /> : <LuSend />}
          {isRequest ? "Send request" : "Send report"}
        </Button>
      </FieldGroup>
    </form>
  );
}

export default function ContactPage() {
  const [type, setType] = useState<ContactType>("clinic_request");

  return (
    <section className="bg-slate-100">
      <div className="container mx-auto grid gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Left: how it works */}
        <div className="lg:self-center">
          <Badge className="bg-[#1a6cfe]/10 px-3 py-1.5 text-[#1a6cfe]" variant="secondary">
            + CONTACT US
          </Badge>
          <h1 className="mt-5 text-3xl font-medium md:text-4xl">
            Bring your clinic <br />
            to <span className="text-[#1a6cfe]">ClinicFlow</span>
          </h1>
          <p className="mt-4 text-slate-500">
            Clinic admin accounts are created by our team. Send us a request and you will be
            ready to set up your clinic in no time.
          </p>

          <ol className="mt-8 grid gap-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#1a6cfe]/10 text-[#1a6cfe]">
                  {step.icon}
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase text-stone-500">Step {i + 1}</p>
                  <h2 className="text-sm font-bold">{step.title}</h2>
                  <p className="text-[13px] text-slate-500">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-5 flex items-center gap-2 text-[13px] text-slate-500">
            <LuShieldCheck className="text-[#1a6cfe]" />
            Patients do not need a request:
            <Link to="/register" className="font-semibold text-blue-600 hover:underline">
              sign up here
            </Link>
          </p>
        </div>

        <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_8px_30px_-12px_rgba(30,90,200,0.15)] sm:p-7">
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#F5F8FF] p-1">
            <button
              type="button"
              onClick={() => setType("clinic_request")}
              className={`rounded-lg py-2 text-[13px] font-semibold ${
                type === "clinic_request" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
              }`}
            >
              Request an account
            </button>
            <button
              type="button"
              onClick={() => setType("report")}
              className={`rounded-lg py-2 text-[13px] font-semibold ${
                type === "report" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
              }`}
            >
              Report a problem
            </button>
          </div>

          <h2 className="mt-5 text-[22px] font-extrabold text-[#0B1B3F]">
            {type === "clinic_request" ? "Request a clinic admin account" : "Report a problem"}
          </h2>
          <p className="mt-1 mb-5 text-[13px] text-slate-500">
            {type === "clinic_request"
              ? "We reply by email with your login details."
              : "Found a bug or something wrong? Tell us and we will fix it."}
          </p>

          <ContactForm key={type} type={type} />
        </div>
      </div>
    </section>
  );
}
