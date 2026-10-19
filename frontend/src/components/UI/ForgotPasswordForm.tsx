import { useState } from "react";
import { Mail, MailCheck, ArrowLeft, ArrowRight } from "lucide-react";
import InputField from "./InputField";
import StatusMessage from "./StatusMessage";
import { useAuth } from "@/context/AuthContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function requestPasswordReset(email) {
  // TODO: call your backend, e.g.
  // await api.post("/auth/forgot-password", { email });
  console.log("reset link requested for", email);
}

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const {forgotPassword} = useAuth();

  const send = async () => {
    setLoading(true);
    try {
      
      await requestPasswordReset(email.trim());
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  if (!EMAIL_REGEX.test(email)) {
    setError("Invalid email address provided.");
    return;
  }
  try {
    console.log("email ----> " + email);
    await forgotPassword(email);
    setError("");
    send();
  } catch (err) {
    console.log("error");
    console.log(err.response?.data?.message)
    // setError(err.response?.data?.message ?? "Something went wrong");
  }
};
  if (sent) {
    return (
      <>
        <StatusMessage
          icon={MailCheck}
          tone="green"
          title="Check your email"
          action={
            <a
              href="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
            >
              <ArrowLeft size={16} /> Back to log in
            </a>
          }
        >
          If an account exists for <span className="font-semibold text-[#0B1B3F]">{email}</span>,
          we've sent a link to reset your password. The link expires soon, so use it right away.
        </StatusMessage>
        <p className="mt-5 text-center text-sm text-slate-500">
          Didn't get it?{" "}
          <button
            type="button"
            onClick={send}
            disabled={loading}
            className="font-semibold text-blue-600 hover:underline disabled:opacity-50"
          >
            {loading ? "Sending…" : "Resend email"}
          </button>
        </p>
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
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-[18px] rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_10px_36px_-14px_rgba(30,90,200,0.18)]"
      >
        <InputField
          large
          id="email"
          label="Email address"
          type="email"
          placeholder="you@clinic.com"
          icon={Mail}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          autoComplete="email"
          error={error}
        />

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-blue-600 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-60"
        >
          {loading ? "Sending…" : "Send reset link"}
          {!loading && <ArrowRight size={16} />}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        <a
          href="/login"
          className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:underline"
        >
          <ArrowLeft size={16} /> Back to log in
        </a>
      </p>
    </section>
  );
}