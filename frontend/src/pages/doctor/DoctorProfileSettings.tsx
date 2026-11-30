import { DashTitle } from "@/components/custom-ui/DashTitle";
import { useAuth } from "@/context/useAuth";

export default function DoctorProfileSettings() {
  const { profile, user } = useAuth();

  return (
    <>
      <DashTitle
        subtitle="DOCTOR PROFILE"
        title="My Profile"
        Description="Your professional and contact details used in the clinic workspace."
      />

      <section className="relative -mt-12 w-full px-6 pb-18 md:px-12">
        <div className="rounded-[18px] border border-[#e3eaf6] bg-white p-5 md:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#5b6783]">First name</p>
              <p className="mt-1 text-sm font-semibold text-[#0b1437]">{profile?.first_name || "-"}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#5b6783]">Last name</p>
              <p className="mt-1 text-sm font-semibold text-[#0b1437]">{profile?.last_name || "-"}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#5b6783]">Email</p>
              <p className="mt-1 text-sm font-semibold text-[#0b1437]">{user?.email || "-"}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#5b6783]">Phone</p>
              <p className="mt-1 text-sm font-semibold text-[#0b1437]">{"phone" in (profile || {}) ? (profile as { phone?: string }).phone || "-" : "-"}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#5b6783]">Bio</p>
              <p className="mt-1 text-sm font-semibold text-[#0b1437]">{"bio" in (profile || {}) ? (profile as { bio?: string }).bio || "-" : "-"}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#5b6783]">Language</p>
              <p className="mt-1 text-sm font-semibold text-[#0b1437]">{"language" in (profile || {}) ? (profile as { language?: string }).language || "-" : "-"}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
