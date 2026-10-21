import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { authService, getErrorMessage } from "@/services/authService";
import OtpInput from "./OtpInput";


const LENGTH = 6;
const RESEND_SECONDS = 30;
const empty = () => Array(LENGTH).fill("");

export default function TwoFactorForm({tempToken}) {
  const navigate = useNavigate();
  const { verifyTwoFactor } = useAuth();

  const [digits, setDigits] = useState(empty());
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);

  // Countdown for the "Resend" link: 30, 29, 28 ... 0
  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length < LENGTH) {
      setError("Enter all 6 digits.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await verifyTwoFactor(code, tempToken); // backend checks the code and sets the cookies
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, "Invalid code. Please try again."));
      setDigits(empty());
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await authService.resendTwoFactor();
      setError("");
      setDigits(empty());
      setSeconds(RESEND_SECONDS);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <section>
      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
        <ShieldCheck size={24} />
      </div>
      <p className="mt-5 text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
        Two-factor authentication
      </p>
      <h1 className="mt-2.5 text-4xl font-extrabold leading-[1.15] tracking-tight text-[#0B1B3F]">
        Verify it’s <span className="text-blue-600">you</span>
      </h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-500">
        Enter the 6-digit verification code to finish logging in.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-[22px] rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_10px_36px_-14px_rgba(30,90,200,0.18)]"
      >
        <div>
          <p className="mb-2.5 text-sm font-medium text-[#0B1B3F]">Verification code</p>
          <OtpInput
            digits={digits}
            onChange={(d) => {
              setDigits(d);
              if (error) setError("");
            }}
            hasError={Boolean(error)}
            disabled={loading}
          />
          {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-blue-600 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-60"
        >
          {loading ? "Verifying…" : "Verify"}
          {!loading && <ArrowRight size={16} />}
        </button>

        <p className="text-center text-sm text-slate-500">
          Didn’t get a code?{" "}
          {seconds > 0 ? (
            <>
              Resend in{" "}
              <b className="font-semibold text-[#0B1B3F]">
                0:{String(seconds).padStart(2, "0")}
              </b>
            </>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="font-semibold text-blue-600 hover:underline"
            >
              Resend code
            </button>
          )}
        </p>
      </form>

      <p className="mt-5 text-center text-sm">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:underline"
        >
          <ArrowLeft size={16} /> Back to log in
        </Link>
      </p>
    </section>
  );
}