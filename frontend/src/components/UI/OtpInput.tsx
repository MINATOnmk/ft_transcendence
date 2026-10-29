import { useRef } from "react";

// 6 separate boxes. `digits` is an array like ["4","8","","","",""]
export default function OtpInput({ digits, onChange, hasError = false, disabled = false }) {
  const refs = useRef([]);
  const length = digits.length;
  const focus = (i) => refs.current[i]?.focus();

  const setDigit = (i, char) => {
    const next = [...digits];
    next[i] = char;
    onChange(next);
  };

  // User typed something in box i
  const handleChange = (i, e) => {
    const char = e.target.value.replace(/\D/g, "").slice(-1); // keep only the last digit typed
    if (!char) return;
    setDigit(i, char);
    if (i < length - 1) focus(i + 1); // jump to the next box
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (digits[i]) setDigit(i, "");            // clear this box
      else if (i > 0) { setDigit(i - 1, ""); focus(i - 1); } // empty? clear the previous one
    } else if (e.key === "ArrowLeft" && i > 0) focus(i - 1);
    else if (e.key === "ArrowRight" && i < length - 1) focus(i + 1);
  };

  // User pasted "123456": fill all the boxes at once
  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    const next = Array(length).fill("");
    pasted.split("").forEach((c, i) => (next[i] = c));
    onChange(next);
    focus(Math.min(pasted.length, length - 1));
  };

  return (
    <div className="grid grid-cols-6 gap-2.5">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          value={d}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1}`}
          disabled={disabled}
          className={`h-[60px] w-full rounded-[14px] border text-center text-2xl font-bold text-[#0B1B3F] transition focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 ${
            hasError
              ? "border-red-400 bg-white"
              : d
              ? "border-blue-200 bg-white"
              : "border-slate-200 bg-[#F5F8FF]"
          }`}
        />
      ))}
    </div>
  );
}