import api from "@/APIs/api";
import { DashTitle } from "@/components/custom-ui/DashTitle";
import TwoFactorSettings from "@/components/custom-ui/TwoFactorSettings";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/services/authService";
import { formatDate, getInitials, hasChanges } from "@/utils/helperFunctions";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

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

  useEffect(() => {
    const getSuperUserProfile = async () => {
      try {
        const res = await api.get("super-users/me").then((r) => r.data);
        setFirstName(res?.firstName ?? "");
        setLastName(res?.lastName ?? "");
        setOriginalFirstName(res?.firstName ?? "");
        setOriginalLastName(res?.lastName ?? "");
        setCreatedAt(res?.createdAt ?? "");
        setUpdateAt(res?.updatedAt ?? "");
        setIs2FAEnabled(Boolean(res?.user?.twoFactorEnabled));
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setIsFetching(false);
      }
    };
    getSuperUserProfile();
  }, []);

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

          <Card className="w-full globale-card-style mt-5">
            <TwoFactorSettings
              is2FAEnabled={is2FAEnabled}
              setIs2FAEnabled={setIs2FAEnabled}
            />
          </Card>
        </div>
      </section>
    </>
  );
}
