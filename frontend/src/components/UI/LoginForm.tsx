import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import InputField from "./InputField";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {getErrorMessage} from "../../services/authService.js"
import { useAuth } from "@/context/AuthContext.jsx";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const [requires2FA, setRequires2FA] = useState(false);
  const [tempToken, setTempToken] = useState("");

  const {login} = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Determine the target route
  const from = location.state?.from?.pathname || "/dashboard";

  const handleClickGoogleButton = async () => {
    window.location.href = 'http://localhost:3000/auth/google';
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: call your auth API here
    console.log({ email, password, remember });
    try {
      const response = await login({ email, password });
      console.log("response");
      console.log(response);
    if (response && response.requires2FA) {
      navigate("/verify-2fa", {
        state: { tempToken: response.tempToken },
      });
      return;
    }
      // navigate(response.requires2FA ? "/verify-2fa" : "/dashboard");
      // 2. Redirect user to intended destination or fallback
      navigate(from, { replace: true });

    } catch (err) {
        const error = getErrorMessage(err);
      alert(error);
    }
  };

  if (requires2FA) {
    return (
      <div>
        <h2>Two-factor authentication</h2>
        <p>Enter the six-digit code from your authenticator app.</p>
        <input placeholder="000000" />
        <button>Verify</button>
      </div>
    );
  }

  return  (
    <section className="w-full max-w-[350px] justify-self-center lg:justify-self-start">
      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-500">
        Welcome back
      </p>
      <h1 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight text-[#0B1B3F]">
        Log in to <span className="text-blue-600">ClinicFlow</span>
      </h1>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
        Manage your patients, appointments and clinic in one easy platform.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-5 space-y-3.5 rounded-[22px] border border-slate-100 bg-white p-[22px] shadow-[0_8px_30px_-12px_rgba(30,90,200,0.15)]"
      >
        <InputField
          id="email"
          label="Email address"
          type="email"
          placeholder="you@clinic.com"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />

        <InputField
          id="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          icon={Lock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          labelRight={
            <a href="#" className="text-xs font-semibold text-blue-600 hover:underline">
              Forgot password?
            </a>
          }
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="text-slate-500 hover:text-slate-700"
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          }
        />

        <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-slate-600">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-slate-300 accent-blue-600"
          />
          Keep me logged in
        </label>

        <button
          type="submit"
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-[13px] font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          Log in
          <ArrowRight size={15} />
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />
          or continue with
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <button
          type="button"
          onClick={handleClickGoogleButton}
          className="flex h-10 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-[#0B1B3F] transition hover:bg-slate-50"
        >
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px] border-blue-600 text-[10px] font-bold text-blue-600">
            G
          </span>
          Continue with Google
        </button>
      </form>

      <p className="mt-4 text-center text-[13px] text-slate-500">
        New to ClinicFlow?{" "}
        {/* <a href="/register" className="font-semibold text-blue-600 hover:underline">
          Create an account
        </a> */}
        <Link className="font-semibold text-blue-600 hover:underline" to="/register"> Create an account</Link>
      </p>
    </section>
  );
}