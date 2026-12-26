"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  GoogleAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signInWithPopup,
  type ConfirmationResult,
} from "firebase/auth";
import { auth } from "../lib/firebase";
import { useAuth } from "../lib/auth";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441]";
const input =
  "w-full rounded-lg border border-[#e9e2d4]/15 bg-[#0d0e0e] px-4 py-3 text-[#e9e2d4] placeholder:text-[#e9e2d4]/35";

function friendlyError(code?: string) {
  switch (code) {
    case "auth/invalid-phone-number":
      return "Phone number sahi nahi hai.";
    case "auth/too-many-requests":
      return "Bahut zyada koshish ho gayi. Thodi der baad try karein.";
    case "auth/invalid-verification-code":
      return "OTP galat hai. Dobara dekh kar daalein.";
    case "auth/code-expired":
      return "OTP ki samay seema khatam ho gayi. Naya OTP mangwayein.";
    case "auth/captcha-check-failed":
      return "Security check fail hua. Page refresh karke dobara try karein.";
    case "auth/billing-not-enabled":
      return "Is project mein asli SMS ke liye Firebase Blaze plan chahiye. Testing ke liye Console mein test number add karein.";
    case "auth/unauthorized-domain":
      return "Ye domain Firebase mein authorized nahi hai. Console mein Authorized domains check karein.";
    default:
      return `Kuch gadbad ho gayi${code ? ` (${code})` : ""}. Dobara try karein.`;
  }
}

export default function LoginForm({ next = "/" }: { next?: string }) {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const confirmation = useRef<ConfirmationResult | null>(null);
  const verifier = useRef<RecaptchaVerifier | null>(null);

  // login ho gaya to aage bhejo
  useEffect(() => {
    if (!loading && user) router.replace(next);
  }, [loading, user, next, router]);

  useEffect(() => {
    return () => {
      verifier.current?.clear();
      verifier.current = null;
    };
  }, []);

  async function sendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("10 ank ka sahi mobile number daalein.");
      return;
    }
    setBusy(true);
    try {
      if (!verifier.current) {
        verifier.current = new RecaptchaVerifier(auth, "recaptcha-container", { size: "invisible" });
      }
      confirmation.current = await signInWithPhoneNumber(auth, `+91${phone}`, verifier.current);
      setStep("otp");
    } catch (err) {
      verifier.current?.clear();
      verifier.current = null;
      setError(friendlyError((err as { code?: string }).code));
    } finally {
      setBusy(false);
    }
  }

  async function verifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^\d{6}$/.test(otp)) {
      setError("6 ank ka OTP daalein.");
      return;
    }
    setBusy(true);
    try {
      await confirmation.current?.confirm(otp);
      // redirect upar wala useEffect karega
    } catch (err) {
      setError(friendlyError((err as { code?: string }).code));
      setBusy(false);
    }
  }

  async function google() {
    setError("");
    setBusy(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      const code = (err as { code?: string }).code;
      if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") {
        setError(friendlyError(code));
      }
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl bg-[#141717] p-7 sm:p-9">
      <h1 className="text-3xl font-light" style={{ fontFamily: "var(--font-display), serif" }}>
        लॉगिन / साइन अप
      </h1>
      <p className="mt-2 text-sm text-[#e9e2d4]/60">
        Naya account alag se nahi banta. Pehli baar login karte hi account ban jaata hai.
      </p>

      {step === "phone" ? (
        <form onSubmit={sendOtp} className="mt-7 space-y-4" noValidate>
          <label className="block text-sm" htmlFor="phone">
            Mobile number
          </label>
          <div className="flex gap-2">
            <span className="flex items-center rounded-lg border border-[#e9e2d4]/15 bg-[#0d0e0e] px-3 text-[#e9e2d4]/70">
              +91
            </span>
            <input
              id="phone"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="98XXXXXXXX"
              className={`${input} ${focus}`}
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className={`w-full rounded-full bg-[#d9a441] px-6 py-3 font-medium text-[#0d0e0e] hover:bg-[#e8b858] disabled:opacity-50 ${focus}`}
          >
            {busy ? "OTP bhej rahe hain..." : "OTP bhejein"}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyOtp} className="mt-7 space-y-4" noValidate>
          <label className="block text-sm" htmlFor="otp">
            +91 {phone} par aaya 6 ank ka OTP
          </label>
          <input
            id="otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="______"
            className={`${input} text-center text-xl tracking-[0.5em] ${focus}`}
          />
          <button
            type="submit"
            disabled={busy}
            className={`w-full rounded-full bg-[#d9a441] px-6 py-3 font-medium text-[#0d0e0e] hover:bg-[#e8b858] disabled:opacity-50 ${focus}`}
          >
            {busy ? "Jaanch rahe hain..." : "Login karein"}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep("phone");
              setOtp("");
              setError("");
            }}
            className={`text-sm text-[#e9e2d4]/60 underline underline-offset-4 hover:text-white ${focus}`}
          >
            Number badlein
          </button>
        </form>
      )}

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-[#3a1d1d] px-4 py-3 text-sm text-[#f3c9c9]">
          {error}
        </p>
      )}

      <div className="my-6 flex items-center gap-3 text-xs text-[#e9e2d4]/40">
        <span className="h-px flex-1 bg-[#e9e2d4]/10" />
        ya
        <span className="h-px flex-1 bg-[#e9e2d4]/10" />
      </div>

      <button
        type="button"
        onClick={google}
        disabled={busy}
        className={`w-full rounded-full border border-[#e9e2d4]/25 px-6 py-3 hover:bg-[#e9e2d4]/10 disabled:opacity-50 ${focus}`}
      >
        Google se login karein
      </button>

      <p className="mt-6 text-xs text-[#e9e2d4]/45">
        Seller banna hai? Login ke baad Dashboard mein apni dukaan khol sakte hain.
      </p>

      <div id="recaptcha-container" />
    </div>
  );
}