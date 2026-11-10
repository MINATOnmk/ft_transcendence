import api from "@/APIs/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/services/authService";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Profile() {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  


  useEffect(() => {

    const getSuperUserProfile = async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const res = await api.get("super-users/me").then((r) => r.data)
      console.log(res);
      setFirstName(res.firstName);
      setLastName(res.lastName);
    }
    getSuperUserProfile();
  }, [])

  const onSaveChanges = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await api.patch("super-users/me", {
        firstName,
        lastName
      })
      toast.success("Profile update successfly")
    }
    catch(error) {
      toast.error(getErrorMessage(error));
    }finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1B3F]">
          Profile
        </h2>
        <p className="mt-1 text-sm text-[#5B6B80]">Your super admin account.</p>
      </div>
      <div className="mt-5 max-w-240">
        <div className="h-28 bg-white border border-[#EEF2F8] p-6 rounded-[24px] flex items-center gap-4 shadow-md ">
          <div className="h-20 w-20 bg-[#DBE8FD] rounded-full flex text-[#1D4ED8] text-[26px] font-extrabold   justify-center items-center">
            KA
          </div>
          <div>
            <div className="text-[26px] font-extrabold">{firstName ? firstName : "..."} {lastName ? lastName : "..."}</div>
            <div className="flex items-center gap-3">
              <div className="text-[12px] bg-[#E8F0FD] w-fit text-[#1D4ED8] py-1 px-3 rounded-full">
                super admin
              </div>
              <p className="text-[13px] text-[#5B6B80]">
                Member since Mar 14, 2026
              </p>
            </div>
          </div>
        </div>
        <div className="mt-5 flex gap-5">
          <div className="p-6 flex-2/3 bg-white shadow:md rounded-[24px]">
            <div className="text-[18px] font-bold">Personal information</div>
            <p className="text-[13px] text-[#5B6B80]">
              This is how your name appears across the dashboard.
            </p>
            <div className="flex gap-4 mt-5.5">
              <div className="flex-1">
                <label className="text-sm text-[#0B1B3F]">First name</label>
                <Input
                  value={firstName ? firstName : "..."}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="h-11 bg-[#F5F8FF] border border-[#E2E8F0]"
                />
              </div>
              <div className="flex-1">
                <label className="text-sm text-[#0B1B3F]">Last name</label>
                <Input
                  value={lastName ? lastName : "..."}
                  onChange={(e) => setLastName(e.target.value)}
                  className="h-11 bg-[#F5F8FF] border border-[#E2E8F0]"
                />
              </div>
            </div>
            <div className="flex justify-end mt-10 gap-3">
              <Button
                variant="outline"
                className="text-sm h-11 font-semibold rounded-[14px] px-4"
              >
                cancel
              </Button>
              <Button onClick={onSaveChanges} className="min-w-32 text-sm h-11 font-semibold rounded-[14px] bg-[#1D6BF3] hover:bg-blue-700 px-4.5">
                {isLoading ? <Spinner fontSize={15} /> : "Save changes "}
              </Button>
            </div>
          </div>
          <div className="flex-1/3 rounded-[24px] bg-white shadow:md p-6">
            <div className="text-[18px] font-bold">Account</div>
            <div className="mt-5.5">
              <p className="text-[12px] text-[#5B6B80]">Member since</p>
              <p className="font-semibold">MAr 14, 2026</p>
            </div>
            <div className="mt-5.5">
              <p className="text-[12px] text-[#5B6B80]">Last update</p>
              <p className="font-semibold">Oct 28, 2026</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
