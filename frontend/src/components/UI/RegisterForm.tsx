import { useState } from "react";
import { Mail, Phone, Eye, EyeOff, ArrowRight } from "lucide-react";
import InputField from "./InputField";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {getErrorMessage} from "../../services/authService.js"
import { useAuth } from "@/context/AuthContext.jsx";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

// Mirrors the backend RegisterDto rules
function validate(form, agreed) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = "First name is required.";
  if (!form.lastName.trim()) errors.lastName = "Last name is required.";
  if (!EMAIL_REGEX.test(form.email)) errors.email = "Invalid email address provided.";
  if (form.password.length < 8) errors.password = "Password must be at least 8 characters.";
  if (form.confirmPassword !== form.password) errors.confirmPassword = "Passwords do not match.";
  if (!agreed) errors.agreed = "You must accept the Terms of Service and Privacy Policy.";
  return errors;
}

export default function RegisterForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const {register} = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Determine the target route
  const from = location.state?.from?.pathname || "/dashboard";

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleClickGoogleButton = async () => {
    window.location.href = 'http://localhost:3000/auth/google';
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("here");
    // const found = validate(form, agreed);
    // setErrors(found);
    // if (Object.keys(found).length > 0) return;

    // Payload matches RegisterDto (confirmPassword stays on the client)
    const payload = {
      email: form.email.trim(),
      password: form.password,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      ...(form.phone.trim() && { phone: form.phone.trim() }),
    };

    // TODO: call your register endpoint, e.g. POST /auth/register
    console.log(payload);
    try {
      const response = await register(payload);
      console.log(response);

      // 2. Redirect user to intended destination or fallback
      navigate(from, { replace: true });
    } catch (err) {
      const error = getErrorMessage(err);
      alert(error);
    }
    
  };

  return (
    <section className="w-full max-w-[400px] justify-self-center lg:justify-self-start">
      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-500">
        Get started
      </p>
      <h1 className="mt-2 text-[28px] font-extrabold leading-tight tracking-tight text-[#0B1B3F]">
        Create your <span className="text-blue-600">account</span>
      </h1>
      <p className="mt-2 text-[13px] text-slate-500">
        Sign up in a minute. No phone calls, no waiting lines.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-5 space-y-4 rounded-[22px] border border-slate-100 bg-white p-[22px] shadow-[0_8px_30px_-12px_rgba(30,90,200,0.15)]"
      >
        <div className="grid grid-cols-2 gap-3">
          <InputField
            id="firstName"
            label="First name"
            placeholder="First name"
            value={form.firstName}
            onChange={handleChange("firstName")}
            autoComplete="given-name"
            error={errors.firstName}
          />
          <InputField
            id="lastName"
            label="Last name"
            placeholder="Last name"
            value={form.lastName}
            onChange={handleChange("lastName")}
            autoComplete="family-name"
            error={errors.lastName}
          />
        </div>

        <InputField
          id="email"
          label="Email address"
          type="email"
          placeholder="you@clinic.com"
          icon={Mail}
          value={form.email}
          onChange={handleChange("email")}
          autoComplete="email"
          error={errors.email}
        />

        <InputField
          id="phone"
          label="Phone"
          type="tel"
          placeholder="Your phone number"
          icon={Phone}
          optional
          value={form.phone}
          onChange={handleChange("phone")}
          autoComplete="tel"
        />

        <div className="grid grid-cols-2 gap-3">
          <InputField
            id="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Min. 8 characters"
            value={form.password}
            onChange={handleChange("password")}
            autoComplete="new-password"
            error={errors.password}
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
          <InputField
            id="confirmPassword"
            label="Confirm password"
            type={showPassword ? "text" : "password"}
            placeholder="Repeat password"
            value={form.confirmPassword}
            onChange={handleChange("confirmPassword")}
            autoComplete="new-password"
            error={errors.confirmPassword}
          />
        </div>

        <div>
          <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-slate-600">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (errors.agreed) setErrors((er) => ({ ...er, agreed: undefined }));
              }}
              className="h-3.5 w-3.5 shrink-0 rounded border-slate-300 accent-blue-600"
            />
            <span>
              I agree to the{" "}
              <a href="#" className="font-medium text-blue-600 hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="font-medium text-blue-600 hover:underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>
          {errors.agreed && <p className="mt-1 text-xs text-red-500">{errors.agreed}</p>}
        </div>

        <button
          type="submit"
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-[13px] font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          Create account
          <ArrowRight size={15} />
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />
          or sign up with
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
        Already have an account?{" "}
        <Link className="font-semibold text-blue-600 hover:underline" to="/login"> Log in</Link>
      </p>
    </section>
  );
}