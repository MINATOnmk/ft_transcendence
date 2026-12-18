import api from "@/APIs/api";
import { getErrorMessage } from "@/services/authService";
import { useRef, useState, type Dispatch, type SetStateAction } from "react";
import { toast } from "react-toastify";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Spinner } from "../ui/spinner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { LockKeyhole } from "lucide-react";
import { dialogStyle } from "./dialogs/dialogStyles";

type TwoFactorSettingsProps = {
  is2FAEnabled: boolean;
  setIs2FAEnabled: Dispatch<SetStateAction<boolean>>;
};

export default function TwoFactorSettings({
  is2FAEnabled,
  setIs2FAEnabled,
}: TwoFactorSettingsProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [is2FASetupLoading, setIs2FASetupLoading] = useState(false);
  const [is2FAVerifying, setIs2FAVerifying] = useState(false);
  const [is2FADialogOpen, setIs2FADialogOpen] = useState(false);
  const [is2FADisabling, setIs2FADisabling] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [otpValue, setOtpValue] = useState("");
  const setupRequestInProgress = useRef(false);

  const onDisable2FA = async () => {
    if (is2FADisabling || otpValue.length !== 6) return;

    try {
      setIs2FADisabling(true);
      await api.post("auth/2fa/disable", { code: otpValue });

      setIs2FAEnabled(false);
      setIs2FADialogOpen(false);

      setQrCode("");
      setOtpValue("");

      toast.success("Two-factor authentication disabled successfully.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIs2FADisabling(false);
    }
  };

  const onEnable2FA = async () => {
    if (is2FAEnabled || qrCode || setupRequestInProgress.current) return;

    setupRequestInProgress.current = true;
    setIs2FASetupLoading(true);
    setQrCode("");
    setOtpValue("");

    try {
      const res = await api.post("auth/2fa/setup", { currentPassword });

      if (!res.data.qrCode) {
        toast.error("Unable to generate the QR code.");
        return;
      }

      setQrCode(res.data.qrCode);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setCurrentPassword("");
      setIs2FASetupLoading(false);
      setupRequestInProgress.current = false;
    }
  };

  const onSendOtp = async () => {
    if (is2FAVerifying) return;

    if (!/^\d{6}$/.test(otpValue)) {
      toast.error("Please enter a valid 6-digit code.");
      return;
    }

    setIs2FAVerifying(true);

    try {
      await api.post("auth/2fa/enable", {
        code: otpValue,
      });

      setIs2FAEnabled(true);
      setIs2FADialogOpen(false);
      setOtpValue("");
      setQrCode("");

      toast.success("Two-factor authentication enabled successfully.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIs2FAVerifying(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 md:gap-0 md:flex-row items-center justify-between w-full bg-white">
      <div>
        <div className="flex items-center w-full gap-2.5">
          <h1 className="text-xl">Two-Factor Authentication</h1>
          <span
            className={`text-[13px] px-3 font-semibold h-9 py-0.5 flex items-center justify-center rounded-full ${
              is2FAEnabled
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 border border-gray-300 text-gray-600"
            }`}
          >
            {is2FAEnabled ? "Enabled" : "Disabled"}
          </span>
        </div>
        <p className=" mt-2 text-gray-400 max-w-125">
          Add an extra layer of security to your super admin account using a
          TOTP authenticator app (Google Authenticator, 1Password, Authy).
        </p>
      </div>

      <Dialog
        open={is2FADialogOpen}
        onOpenChange={(open) => {
          if (!open && (is2FAVerifying || is2FADisabling || is2FASetupLoading)) return;

          setIs2FADialogOpen(open);

          if (!open) {
            setCurrentPassword("");
            setQrCode("");
            setOtpValue("");
          }
        }}
      >
        <DialogTrigger
          render={
            <Button
              disabled={is2FADisabling}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-5"
            >
              <LockKeyhole />
              {is2FAEnabled ? "Disable 2FA" : "Enable 2FA"}
            </Button>
          }
        />

        {is2FAEnabled ? (
          <DialogContent className={`${dialogStyle.content} sm:max-w-md`}>
            <DialogHeader className={dialogStyle.header}>
              <div className={dialogStyle.dangerIcon}>
                <LockKeyhole className="size-6" />
              </div>
              <div className="min-w-0 flex-1">
                <DialogTitle className={dialogStyle.title}>Disable 2FA</DialogTitle>
                <DialogDescription className={dialogStyle.description}>
                  Enter the current 6-digit code from your authenticator app.
                </DialogDescription>
              </div>
            </DialogHeader>
            <div className={dialogStyle.body}>
              <Input
                aria-label="Verification code"
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, "").slice(0, 6))}
                disabled={is2FADisabling}
                placeholder="000000"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                className="h-10 text-center tracking-[0.4em]"
              />
            </div>
            <DialogFooter className={dialogStyle.footer}>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button
                onClick={onDisable2FA}
                disabled={is2FADisabling || otpValue.length !== 6}
                className="bg-red-500 transition-colors hover:bg-red-600"
              >
                {is2FADisabling ? <Spinner /> : "Disable 2FA"}
              </Button>
            </DialogFooter>
          </DialogContent>
        ) : !qrCode ? (
          <DialogContent className={`${dialogStyle.content} sm:max-w-md`}>
            <DialogHeader className={dialogStyle.header}>
              <DialogTitle className={dialogStyle.title}>Confirm your password</DialogTitle>
              <DialogDescription className={dialogStyle.description}>
                Enter your current password to set up 2FA.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={(e) => { e.preventDefault(); onEnable2FA(); }}>
              <div className={dialogStyle.body}>
                <Input
                  type="password"
                  autoComplete="current-password"
                  aria-label="Current password"
                  placeholder="Current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  disabled={is2FASetupLoading}
                  required
                />
              </div>
              <DialogFooter className={dialogStyle.footer}>
                <DialogClose render={<Button type="button" variant="outline">Cancel</Button>} />
                <Button type="submit" disabled={!currentPassword || is2FASetupLoading}>
                  {is2FASetupLoading ? <Spinner /> : "Continue"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        ) : (
          <DialogContent className={`${dialogStyle.content} sm:max-w-md`}>
            <DialogHeader className={dialogStyle.header}>
              <div className={dialogStyle.icon}>
                <LockKeyhole className="size-6" />
              </div>
              <div className="min-w-0 flex-1">
                <DialogTitle className={dialogStyle.title}>
                  Set up Two-Factor Authentication
                </DialogTitle>
                <DialogDescription className={dialogStyle.description}>
                  Scan the QR code with your authenticator app, then enter the
                  6-digit code below.
                </DialogDescription>
              </div>
            </DialogHeader>

            <div className={dialogStyle.body}>
              <div className="flex flex-col items-center justify-center p-4">
                <img src={qrCode} alt="2FA QR Code" className="w-48 h-48 object-contain" />
              </div>
              <p className="text-sm text-slate-500 text-center">
                Complete setup within 5 minutes.
              </p>

              <label className="block mt-4 text-sm font-medium">
                Verification Code
              </label>

              <Input
                value={otpValue}
                onChange={(e) => {
                  setOtpValue(e.target.value.replace(/\D/g, "").slice(0, 6));
                }}
                disabled={is2FASetupLoading || is2FAVerifying || !qrCode}
                placeholder="000000"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                className="mt-2.5 h-10 text-center tracking-[0.4em]"
              />
            </div>

            <DialogFooter className={dialogStyle.footer}>
              <DialogClose
                render={
                  <Button variant="outline" disabled={is2FAVerifying}>
                    Cancel
                  </Button>
                }
              />

              <Button
                type="button"
                onClick={onSendOtp}
                disabled={
                  is2FASetupLoading ||
                  is2FAVerifying ||
                  !qrCode ||
                  otpValue.length !== 6
                }
              >
                {is2FAVerifying ? (
                  <Spinner fontSize={15} />
                ) : (
                  "Verify and enable"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
