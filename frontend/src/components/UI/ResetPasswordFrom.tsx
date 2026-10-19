import { useState } from "react";
import { Eye, EyeOff, ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import InputField from "./InputField";
import StatusMessage from "./StatusMessage";

async function resetPassword(token, password) {
  // TODO: call your backend, e.g.
  // await api.post("/auth/reset-password", { token, password });
  console.log("password reset with token", token, password.length);
}

export default function ResetPasswordForm() {
  // The emailed link should look like: /reset-password?token=XXXX
  const token = new URLSearchParams(window.location.search).get("token");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (!token) {
    return (
      <StatusMessage
        icon={AlertTriangle}
        tone="orange"
        title="Invalid reset link"
        action={
          <a
            href="/forgot-password"
            className="inline-flex h-12 w-full items-center justify-center rounded-[14px] bg-blue-600 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700"
          >
            Request a new link
          </a>
        }
      >
        This link is missing or has expired. Request a new one to continue.
      </StatusMessage>
    );
  }

  if (done) {
    return (
      <StatusMessage
        icon={CheckCircle2}
        tone="green"
        title="Password updated"
        action={
          <a
            href="/login"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-blue-600 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700"
          >
            Log in <ArrowRight size={16} />
          </a>
        }
      >
        Your password has been changed. You can now log in with your new password.
      </StatusMessage>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = {};
    if (password.length < 8) found.password = "Password must be at least 8 characters.";
    if (confirm !== password) found.confirm = "Passwords do not match.";
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      await resetPassword(token, password);
      setDone(true);
    } catch {
      setErrors({ form: "This link is invalid or has expired. Request a new one." });
    } finally {
      setLoading(false);
    }
  };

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
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-[18px] rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_10px_36px_-14px_rgba(30,90,200,0.18)]"
      >
        <InputField
          large
          id="password"
          label="New password"
          type={showPassword ? "text" : "password"}
          placeholder="Min. 8 characters"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((er) => ({ ...er, password: undefined }));
          }}
          autoComplete="new-password"
          error={errors.password}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="text-slate-500 hover:text-slate-700"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />

        <InputField
          large
          id="confirm"
          label="Confirm new password"
          type={showPassword ? "text" : "password"}
          placeholder="Repeat password"
          value={confirm}
          onChange={(e) => {
            setConfirm(e.target.value);
            setErrors((er) => ({ ...er, confirm: undefined }));
          }}
          autoComplete="new-password"
          error={errors.confirm}
        />

        {errors.form && <p className="text-xs text-red-500">{errors.form}</p>}

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-blue-600 text-[15px] font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:opacity-60"
        >
          {loading ? "Saving…" : "Reset password"}
          {!loading && <ArrowRight size={16} />}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        Remembered it?{" "}
        <a href="/login" className="font-semibold text-blue-600 hover:underline">
          Log in
        </a>
      </p>
    </section>
  );
}
