import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuCalendarDays, LuDownload, LuFileText, LuX } from "react-icons/lu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getAttachmentUrl,
  getBookingResult,
  type Result,
  type ResultAttachment,
} from "@/APIs/resultApi";

interface ResultDialogProps {
  bookingId: string | null;
  onClose: () => void;
}

interface LabTest {
  name: string;
  code: string;
}

function formatDay(date: string | null | undefined) {
  if (!date) {
    return "";
  }
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getLines(text: string | null) {
  if (!text) {
    return [];
  }
  const lines: string[] = [];
  for (const line of text.split("\n")) {
    if (line.trim() !== "") {
      lines.push(line.trim());
    }
  }
  return lines;
}

function getLabTests(text: string | null) {
  const tests: LabTest[] = [];

  for (const line of getLines(text)) {
    const openIndex = line.indexOf("(");
    const closeIndex = line.indexOf(")");

    if (openIndex !== -1 && closeIndex > openIndex) {
      tests.push({
        name: line.slice(0, openIndex).trim(),
        code: line.slice(openIndex + 1, closeIndex).trim(),
      });
    } else {
      tests.push({ name: line, code: "" });
    }
  }
  return tests;
}

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2 border-t border-slate-200 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <div className="text-[15px] leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function TextValue({ text }: { text: string | null }) {
  if (!text) {
    return <p className="text-slate-400">Not provided</p>;
  }
  return <p className="whitespace-pre-wrap wrap-break-word">{text}</p>;
}

export function ResultDialog({ bookingId, onClose }: ResultDialogProps) {
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!bookingId) {
      return;
    }

    let cancelled = false;

    async function loadResult(id: string) {
      setLoading(true);
      setError("");
      setResult(null);
      try {
        const data = await getBookingResult(id);
        if (!cancelled) {
          setResult(data);
        }
      } catch {
        if (!cancelled) {
          setError("Could not load the result. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadResult(bookingId);

    return () => {
      cancelled = true;
    };
  }, [bookingId]);

  if (!bookingId) {
    return null;
  }

  let doctorName = "Your doctor";
  let initials = "DR";
  if (result && result.doctor) {
    doctorName = `Dr. ${result.doctor.first_name} ${result.doctor.last_name}`;
    initials = `${result.doctor.first_name.charAt(0)}${result.doctor.last_name.charAt(0)}`;
  }

  let visitInfo = "Medical report of your visit";
  if (result && result.booking && result.booking.slot) {
    const slot = result.booking.slot;
    visitInfo = `${formatDay(slot.date)}, ${slot.start_time.slice(0, 5)}`;
    if (slot.clinic) {
      visitInfo = `${visitInfo} at ${slot.clinic.name}`;
    }
  }

  let pdfFile: ResultAttachment | null = null;
  const otherFiles: ResultAttachment[] = [];
  if (result && result.attachments) {
    for (const file of result.attachments) {
      if (!pdfFile && file.file_type === "application/pdf") {
        pdfFile = file;
      } else {
        otherFiles.push(file);
      }
    }
  }

  let labTests: LabTest[] = [];
  if (result) {
    labTests = getLabTests(result.lab_tests_requested);
  }

  return (
    <Dialog
      open={true}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-2xl"
      >
        <div className="flex items-center gap-4 border-b border-slate-200 px-6 py-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-50 text-lg font-bold text-(--primary-color)">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <DialogTitle className="text-lg font-bold text-slate-900">
              {doctorName}
            </DialogTitle>
            <DialogDescription className="mt-0.5 text-sm text-slate-500">
              {visitInfo}
            </DialogDescription>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <LuX className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {loading && (
            <p
              role="status"
              className="py-10 text-center text-sm text-slate-500"
            >
              Loading result…
            </p>
          )}

          {!loading && error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {!loading && !error && !result && (
            <p className="py-10 text-center text-sm text-slate-500">
              The doctor has not added a result for this appointment yet.
            </p>
          )}

          {!loading && !error && result && (
            <>
              <p className="text-sm font-medium text-slate-500">Diagnosis</p>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                {result.diagnosis ? result.diagnosis : "Not provided"}
              </h2>

              {result.follow_up_required && (
                <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-blue-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <LuCalendarDays className="size-6 shrink-0 text-(--primary-color)" />
                    <p className="text-[15px] text-slate-700">
                      Your doctor wants to see you again
                      {result.follow_up_date && (
                        <>
                          {" "}
                          on{" "}
                          <span className="font-bold text-slate-900">
                            {formatDay(result.follow_up_date)}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                  <Link
                    to={`/dashboard/patient/doctors/${result.doctor_id}`}
                    className="shrink-0 rounded-xl bg-(--primary-color) px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    Book follow-up
                  </Link>
                </div>
              )}

              <div className="mt-6">
                <Row label="Symptoms">
                  <TextValue text={result.symptoms} />
                </Row>

                <Row label="Treatment">
                  <TextValue text={result.treatment} />
                </Row>

                <Row label="Prescription">
                  <TextValue text={result.prescription} />
                </Row>

                <Row label="Recommendations">
                  <TextValue text={result.recommendations} />
                </Row>

                <Row label="Lab tests">
                  {labTests.length === 0 ? (
                    <p className="text-slate-400">None requested</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {labTests.map((test, index) => (
                        <span
                          key={index}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-800"
                        >
                          {test.name}
                          {test.code && (
                            <span className="ml-1 font-semibold text-slate-500">
                              {test.code}
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  )}
                </Row>

                {otherFiles.length > 0 && (
                  <Row label="Attachements">
                    <div className="flex flex-col gap-2">
                      {otherFiles.map((file) => (
                        <a
                          key={file.id}
                          href={getAttachmentUrl(file)}
                          target="_blank"
                          rel="noreferrer"
                          title={file.title ? file.title : "Attachment"}
                          className="flex min-w-0 items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-(--primary-color) transition hover:bg-blue-50"
                        >
                          <LuFileText className="size-5 shrink-0" />
                          <span className="truncate">
                            {file.title ? file.title : "Attachment"}
                          </span>
                        </a>
                      ))}
                    </div>
                  </Row>
                )}
              </div>
            </>
          )}
        </div>

        {!loading && !error && result && (
          <div className="flex items-center justify-between gap-4 border-t border-slate-200 px-6 py-4">
            <p className="text-sm text-slate-500">
              Written on{" "}
              {new Date(result.created_at).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            {pdfFile && (
              <a
                href={getAttachmentUrl(pdfFile)}
                download
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-(--primary-color) transition hover:bg-blue-50"
              >
                <LuDownload className="size-4" />
                Download
              </a>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
