import api from "@/APIs/api";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/services/authService";
import { formatDate, getInitials, hasChanges } from "@/utils/helperFunctions";
import { LockKeyhole } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

// return to this save are if you ctrl+z

export default function Profile() {
  const [error, setError] = useState(false);
  const [createdAt, setCreatedAt] = useState("");
  const [updateAt, setUpdateAt] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isFetching, setIsFetching] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [originalFirstName, setOriginalFirstName] = useState("");
  const [originalLastName, setOriginalLastName] = useState("");

  // FOR 2FA
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [is2FASetupLoading, setIs2FASetupLoading] = useState(false);
  const [is2FAVerifying, setIs2FAVerifying] = useState(false);
  const [is2FADialogOpen, setIs2FADialogOpen] = useState(false);
  const [is2FADisabling, setIs2FADisabling] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [otpValue, setOtpValue] = useState("");

  const setupRequestInProgress = useRef(false);

  useEffect(() => {
    const getSuperUserProfile = async () => {
      try {
        // await new Promise((resolve) => setTimeout(resolve, 2000));
        const res = await api.get("super-users/me").then((r) => r.data);
        console.log(res);
        setFirstName(res.firstName);
        setLastName(res.lastName);
        setOriginalFirstName(res.firstName);
        setOriginalLastName(res.lastName);
        setCreatedAt(res.createdAt);
        setUpdateAt(res.updatedAt);
        setIs2FAEnabled(Boolean(res.user?.twoFactorEnabled));
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsFetching(false);
      }
    };
    getSuperUserProfile();
  }, []);

  const onDisable2FA = async () => {
    if (is2FADisabling) return;

    try {
      setIs2FADisabling(true);
      // await new Promise((resolve) => setTimeout(resolve, 2000));
      await api.post("auth/2fa/disable");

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

  const onSaveChanges = async () => {
    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();

    if (cleanFirstName.length < 2 || cleanLastName.length < 2) {
      setError(true);
      return;
    }

    setError(false);
    setIsLoading(true);
    try {
      // await new Promise((resolve) => setTimeout(resolve, 2000));
      const res = await api.patch("super-users/me", {
        firstName: cleanFirstName,
        lastName: cleanLastName,
      });

      setOriginalFirstName(res.data.firstName);
      setOriginalLastName(res.data.lastName);
      setFirstName(res.data.firstName);
      setLastName(res.data.lastName);
      setUpdateAt(res.data.updatedAt);
      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const onCancel = () => {
    setFirstName(originalFirstName);
    setLastName(originalLastName);
    setError(false);
  };

  const onEnable2FA = async () => {
    if (is2FAEnabled || qrCode || setupRequestInProgress.current) return;

    setupRequestInProgress.current = true;
    setIs2FASetupLoading(true);
    setQrCode("");
    setOtpValue("");

    try {
      const res = await api.post("auth/2fa/setup");

      if (!res.data.qrCode) {
        toast.error("Unable to generate the QR code.");
        return;
      }

      setQrCode(res.data.qrCode);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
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

  const isProfileChange = hasChanges(
    firstName,
    lastName,
    originalFirstName,
    originalLastName,
  );

  const initials = getInitials(firstName, lastName);

  return (
    <>
      <DashTitle
        subtitle="profile"
        title="personal Settings"
        Description={`${firstName && lastName ? `${firstName} ${lastName} — ` : ""}
          keep your personal information up to date.`}
      />

      {/* <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1B3F]">
          Profile
        </h2>
        <p className="mt-1 text-sm text-[#5B6B80]">Your super admin account.</p>
      </div> */}
      <section className="-mt-12 px-6 pb-18 md:px-12 flex flex-col justify-between items-center gap-10">
        <div className="w-full">
          <div className=" bg-white border border-[#EEF2F8] p-5 md:p-6  rounded-[24px] flex flex-col md:flex-row items-center gap-2  md:gap-4 shadow-sm ">
            <div className="h-20 w-20 bg-[#DBE8FD] rounded-full flex text-[#1D4ED8] text-[26px] font-extrabold   justify-center items-center">
              {initials || "SU"}
            </div>
            <div>
              {isFetching ? (
                <div className="flex gap-3 mb-2.5">
                  <Skeleton className="w-24 h-4 rounded-[12px]" />
                  <Skeleton className="w-24 h-4 rounded-[12px]" />
                </div>
              ) : (
                <div className="text-[26px] md:text-left text-center font-extrabold">
                  {" "}
                  {firstName} {lastName}
                </div>
              )}
              <div className="flex flex-col mt-2 md:m-0 md:flex-row items-center gap-2">
                <div className="text-[12px] bg-[#E8F0FD] w-fit text-[#1D4ED8] py-1 px-3 rounded-full">
                  super admin
                </div>
                <div className="text-[13px] text-[#5B6B80] flex gap-1 items-center">
                  Member since
                  {isFetching ? (
                    <Skeleton className="w-28 h-3 rounded-[12px]" />
                  ) : (
                    <span className="font-semibold text-[12px]">
                      {formatDate(createdAt)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5 flex flex-col md:flex-row gap-5">
            <div className="p-6  md:flex-2/3 bg-white shadow-sm rounded-[24px]">
              <div className="text-[18px] font-bold">Personal information</div>
              <p className="text-[13px] text-[#5B6B80]">
                This is how your name appears across the dashboard.
              </p>
              <div className="flex flex-col md:flex-row gap-4 mt-5.5">
                <div className="flex-1">
                  <label className="text-[12px] text-[#0B1B3F]">
                    First name
                  </label>
                  <Input
                    disabled={isFetching || isLoading}
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      // setError(false);
                    }}
                    className={`h-11 bg-[#F5F8FF] border transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100 ${error && firstName.trim().length < 2 ? "border-red-500 focus-visible:ring-red-200 focus-visible:border-red-500" : "border-[#E2E8F0]"} `}
                  />
                  {error && firstName.trim().length < 2 && (
                    <p className="text-xs text-red-500 mt-1">
                      First name must contain at least 2 characters.
                    </p>
                  )}
                </div>
                <div className="flex-1">
                  <label className="text-[12px] text-[#0B1B3F]">
                    Last name
                  </label>
                  <Input
                    disabled={isFetching || isLoading}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={`h-11 bg-[#F5F8FF] border transition-colors focus:bg-white focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-100 ${error && lastName.trim().length < 2 ? "border-red-500 focus-visible:ring-red-200 focus-visible:border-red-500" : "border-[#E2E8F0]"} `}
                  />
                  {error && lastName.trim().length < 2 && (
                    <p className="text-xs text-red-500 mt-1">
                      Last name must contain at least 2 characters.
                    </p>
                  )}
                </div>
              </div>
              <div className="flex justify-end mt-10 gap-3">
                <Button
                  disabled={!isProfileChange || isLoading}
                  onClick={onCancel}
                  variant="outline"
                  className="text-sm h-11 font-semibold rounded-[14px] px-4"
                >
                  cancel
                </Button>
                <Button
                  disabled={!isProfileChange || isFetching || isLoading}
                  onClick={onSaveChanges}
                  className="min-w-32 text-sm h-11 font-semibold rounded-[14px] bg-[#1D6BF3] hover:bg-blue-700 px-4.5"
                >
                  {isLoading ? <Spinner fontSize={15} /> : "Save changes "}
                </Button>
              </div>
            </div>
            <div className="md:flex-1/3 rounded-[24px] bg-white shadow:md p-6">
              <div className="text-[18px] font-bold">Account</div>
              <div className="mt-5.5">
                <p className="text-[12px] text-[#5B6B80]">Member since</p>
                {isFetching ? (
                  <Skeleton className="w-28 h-4 mt-1 rounded-[12px]" />
                ) : (
                  <p className="font-semibold">{formatDate(createdAt)}</p>
                )}
              </div>
              <div className="mt-5.5">
                <p className="text-[12px] text-[#5B6B80]">Last update</p>
                {isFetching ? (
                  <Skeleton className="w-28 h-4 mt-1 rounded-[12px]" />
                ) : (
                  <p className="font-semibold">{formatDate(updateAt)}</p>
                )}
              </div>
            </div>
          </div>

          <div className=" mt-5 mb-20 md:mb-0 rounded-[24px] shadow-sm p-6 flex flex-col gap-5 md:gap-0 md:flex-row items-center justify-between  w-full  bg-white">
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
                Add an extra layer of security to your super admin account using
                a TOTP authenticator app (Google Authenticator, 1Password,
                Authy).
              </p>
            </div>

            <Dialog
              open={is2FADialogOpen}
              onOpenChange={(open) => {
                if (!open && (is2FAVerifying || is2FADisabling)) return;

                setIs2FADialogOpen(open);

                if (open && !is2FAEnabled) {
                  onEnable2FA();
                }

                if (!open) {
                  setOtpValue("");
                }
              }}
            >
              <DialogTrigger
                render={
                  <Button
                    disabled={isFetching || is2FADisabling}
                    className="bg-blue-600 hover:bg-blue-700 px-6 py-5"
                  >
                    <LockKeyhole />
                    {is2FAEnabled ? "Disable 2FA" : "Enable 2FA"}
                  </Button>
                }
              />

              {is2FAEnabled ? (
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Change 2FA state</DialogTitle>
                    <DialogDescription>
                      Are you sure you want to disable 2FA
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose
                      render={<Button variant="outline">Cancel</Button>}
                    />
                    <Button
                      onClick={onDisable2FA}
                      disabled={is2FADisabling}
                      className="bg-red-500 transition-colors hover:bg-red-600"
                    >
                      {is2FADisabling ? <Spinner /> : "Disable 2FA"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              ) : (
                <DialogContent className="sm:max-w-sm">
                  <DialogHeader>
                    <DialogTitle>Set up Two-Factor Authentication</DialogTitle>

                    <DialogDescription>
                      Scan the QR code with your authenticator app, then enter
                      the 6-digit code below.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="w-full">
                    <div className="flex flex-col items-center justify-center p-4">
                      {is2FASetupLoading ? (
                        <Skeleton className="w-48 h-48 rounded-[14px]" />
                      ) : qrCode ? (
                        <img
                          src={qrCode}
                          alt="2FA QR Code"
                          className="w-48 h-48 object-contain"
                        />
                      ) : (
                        <div className="w-48 h-48 flex items-center justify-center text-sm text-red-500 text-center">
                          QR code could not be loaded.
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-slate-500 mt-2 text-center">
                      Scan this QR code with your authenticator app.
                    </p>

                    <label className="block mt-4 text-sm font-medium">
                      Verification Code
                    </label>

                    <Input
                      value={otpValue}
                      onChange={(e) => {
                        setOtpValue(
                          e.target.value.replace(/\D/g, "").slice(0, 6),
                        );
                      }}
                      disabled={is2FASetupLoading || is2FAVerifying || !qrCode}
                      placeholder="000000"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      className="mt-2.5 h-10 text-center tracking-[0.4em]"
                    />
                  </div>

                  <DialogFooter>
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
        </div>
      </section>
    </>
  );
}
