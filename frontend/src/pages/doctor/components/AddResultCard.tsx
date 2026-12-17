import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { LuSave } from "react-icons/lu";


import api from "@/APIs/api";
import { completeBooking } from "@/APIs/bookingApi";
import { getBookingResult } from "@/APIs/resultApi";
import { getErrorMessage } from "@/services/authService";
import { resultSchema, type ResultSchema } from "@/types/zodSchemas";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Spinner } from "@/components/ui/spinner";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";

const TEXT_FIELDS = [
  { name: "symptoms", label: "Symptoms", placeholder: "What the patient feels" },
  { name: "diagnosis", label: "Diagnosis", placeholder: "Your diagnosis" },
  { name: "treatment", label: "Treatment", placeholder: "Treatment given or planned" },
  { name: "prescription", label: "Prescription", placeholder: "Medicines and doses" },
  { name: "recommendations", label: "Recommendations", placeholder: "Advice for the patient" },
  { name: "lab_tests_requested", label: "Lab tests requested", placeholder: "Tests to do, if any" },
] as const;

const EMPTY_FORM: ResultSchema = {
  symptoms: "",
  diagnosis: "",
  treatment: "",
  prescription: "",
  recommendations: "",
  lab_tests_requested: "",
  follow_up_required: false,
  follow_up_date: "",
  file: undefined,
};

const BLOCKED_MESSAGES: Record<string, string> = {
  PENDING:
    "The patient has not checked in yet. Ask reception to check the patient in, then you can save the result and complete the visit.",
  CANCELLED: "This appointment was cancelled, so it can not be completed.",
  NO_SHOW: "The patient did not come to this appointment, so it can not be completed.",
};

const DEFAULT_BLOCKED_MESSAGE =
  "You can only complete a visit after the patient is checked in.";

type Props = {
  bookingId: string;
  bookingStatus: string;
  onCreated?: () => void;
};

export default function AddResultCard({ bookingId, bookingStatus, onCreated }: Props) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResultSchema>({
    resolver: zodResolver(resultSchema),
    defaultValues: EMPTY_FORM,
  });

  const followUpRequired = useWatch({ control, name: "follow_up_required" });

  const [uploadProgress, setUploadProgress] = useState(0);

  const [isCompleted, setIsCompleted] = useState(bookingStatus === "COMPLETED");

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const buildResultBody = (data: ResultSchema) => ({
    symptoms: data.symptoms,
    diagnosis: data.diagnosis,
    treatment: data.treatment,
    prescription: data.prescription,
    recommendations: data.recommendations,
    lab_tests_requested: data.lab_tests_requested,
    follow_up_required: data.follow_up_required,
    follow_up_date: data.follow_up_required ? data.follow_up_date : undefined,
  });

  // first try: create the result. retry after a failure: the result exists, so update it
  const saveResult = async (data: ResultSchema) => {
    const existing = await getBookingResult(bookingId);
    if (existing) {
      await api.patch(`/results/${existing.id}`, buildResultBody(data));
      return existing.id;
    }

    const response = await api.post("/results", {
      booking_id: bookingId,
      ...buildResultBody(data),
    });
    return response.data.id;
  };

  const uploadFile = async (resultId: string, file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    await api.post(`/result-attachments/result/${resultId}`, formData, {
      onUploadProgress: (event) => {
        const total = event.total ?? file.size;
        const percent = Math.round((event.loaded * 100) / total);
        setUploadProgress(percent);
      },
    });
  };

  const onSubmit = async (data: ResultSchema) => {
    try {
      const resultId = await saveResult(data);

      if (data.file && data.file !== uploadedFile) {
        await uploadFile(resultId, data.file);
        setUploadedFile(data.file);
      }

      await completeBooking(bookingId);

      toast.success("Result saved and visit completed.");
      setIsCompleted(true);

      if (onCreated) {
        onCreated();
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setUploadProgress(0);
    }
  };

  const blockedMessage = isCompleted
    ? "This visit is completed. You can not add a result anymore."
    : BLOCKED_MESSAGES[bookingStatus] ?? DEFAULT_BLOCKED_MESSAGE;

  if (isCompleted || bookingStatus !== "CHECKED_IN") {
    return (
      <Card className="w-full globale-card-style">
        <CardHeader>
          <CardTitle className="text-lg font-bold tracking-tight text-ink">
            Appointment <span className="text-(--primary-color)">result</span>
          </CardTitle>
          <CardDescription role="status" className="text-sm text-ink-soft">
            {blockedMessage}
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="w-full globale-card-style">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <CardHeader>
          <CardTitle className="text-lg font-bold tracking-tight text-ink">
            Appointment <span className="text-(--primary-color)">result</span>
          </CardTitle>
          <CardDescription className="text-sm text-ink-soft">
            Write what happened during the visit. All fields are optional.
          </CardDescription>
        </CardHeader>

        <CardContent className="mt-5">
          <FieldGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {TEXT_FIELDS.map((field) => (
              <Field key={field.name} data-invalid={!!errors[field.name]}>
                <FieldLabel htmlFor={field.name}>{field.label}</FieldLabel>
                <Textarea
                  id={field.name}
                  placeholder={field.placeholder}
                  aria-invalid={!!errors[field.name]}
                  {...register(field.name)}
                />
                <FieldError errors={[errors[field.name]]} />
              </Field>
            ))}

            <Field orientation="horizontal" className="sm:col-span-2">
              <Controller
                name="follow_up_required"
                control={control}
                render={({ field }) => (
                  <Switch
                    id="follow_up_required"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
              <FieldLabel htmlFor="follow_up_required">Follow-up visit needed</FieldLabel>
            </Field>

            {followUpRequired && (
              <Field data-invalid={!!errors.follow_up_date}>
                <FieldLabel htmlFor="follow_up_date">Follow-up date</FieldLabel>
                <Input
                  id="follow_up_date"
                  type="date"
                  aria-invalid={!!errors.follow_up_date}
                  {...register("follow_up_date")}
                />
                <FieldError errors={[errors.follow_up_date]} />
              </Field>
            )}

            <Field data-invalid={!!errors.file} className="sm:col-span-2">
              <FieldLabel htmlFor="file">Attachment (PDF, JPG or PNG, max 10MB)</FieldLabel>
              <Controller
                name="file"
                control={control}
                render={({ field }) => (
                  <Input
                    id="file"
                    type="file"
                    accept="application/pdf,image/jpeg,image/png"
                    aria-invalid={!!errors.file}
                    onChange={(event) => field.onChange(event.target.files?.[0])}
                  />
                )}
              />
              <FieldError errors={[errors.file]} />

              {uploadProgress > 0 && (
                <Progress value={uploadProgress}>
                  <ProgressLabel className="text-xs text-ink-soft">Uploading file...</ProgressLabel>
                  <ProgressValue className="text-xs text-ink-soft" />
                </Progress>
              )}
            </Field>
          </FieldGroup>
        </CardContent>

        <CardFooter className="mt-6 justify-end bg-white">
          <Button type="submit" disabled={isSubmitting} className="btnPrimary">
            {isSubmitting ? <Spinner /> : <LuSave />} Save result & complete the visit
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}