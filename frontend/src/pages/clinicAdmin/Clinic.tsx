import { LuEye, LuHospital, LuNotepadText, LuSave, LuX } from "react-icons/lu";
// import logo from "../../assets/images/logo.png";
import { ButtonBlue, ButtonWhite } from "../../components/UI/Button";
import { useState } from "react";
import { Input } from "../../components/UI/Inputs";
import { Textarea } from "../../components/UI/Textarea";
import { Select } from "../../components/UI/SelcetOption";

export default function ClinicPage() {
  const [name, setName] = useState("");
  const [specialties, setSpecialties] = useState<string[]>([]);

  const isIn = (target: string) => {
    return specialties.find((ele) => ele === target);
  };
  const handleSpecialties = (target: string) => {
    if (isIn(target)) {
      setSpecialties(specialties.filter((ele) => ele !== target));
    } else {
      setSpecialties((prev) => [...prev, target]);
    }
  };

  const specialtiesAvailable = [
    { label: "Cardiology", value: "cardiology" },
    { label: "Dentistry", value: "dentistry" },
    { label: "Dermatology", value: "dermatology" },
  ];

  const clinic = {
    id: 1,
    Clinic_Admin_id: 1,
    name: "clinic sir lcasa",
    description: "sir lcasa a wldi",
    // logo_url:,
    phone: "+212 5 00 00 00 00",
    city: "casablanca",
    address: "firdaws bd.142",
    // TbWorld: "casablanca",
    // longitude: "casablanca",
    website: "https://google.com",
    status: "open",
    branch: ["Cardiology", "General Practice"],
  };

  const steelMissing = ["ICE number", "Description"];
  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <div className="w-full p-3 sm:p-5 bg-white shadow-xl rounded-2xl flex justify-between items-center gap-3">
          <div className="w-full flex justify-between items-center">
            <div className="flex justify-between items-start gap-5">
              <div className="text-[#1a6cff] bg-blue-300 border border-blue-400 p-3 rounded-2xl">
                <LuHospital size={50} />
              </div>
              <div className="flex flex-col justify-start items-start gap-3">
                <h1 className="capitalize text-5xl">
                  Clinic <span className="text-[#1a6cff]">profile</span>
                </h1>
                <p className="text-slate-600">
                  What patients see when they find and book your clinic online.
                </p>
              </div>
            </div>
            <div className="flex justify-between items-center gap-3">
              <div className="text-green-500 bg-white border border-green-500 rounded-xl py-1 px-4 flex justify-center items-center gap-2 shadow-2xl">
                <div className="rounded-full bg-green-500 w-2 h-2" />
                <p className="font-bold">Visible to patients</p>
              </div>
              <ButtonWhite
                text={"preview public page"}
                action={() => {}}
                Icon={LuEye}
                padding={"py-2 px-6"}
              />
              <ButtonBlue
                text={"save changes"}
                action={() => {}}
                Icon={LuSave}
                padding={"py-2 px-6"}
              />
            </div>
          </div>
        </div>

        <div className="w-full p-3 sm:p-5 bg-white shadow-xl rounded-2xl flex justify-between items-start flex-col gap-3">
          <div className="flex justify-between items-center gap-3">
            <div className="border-5 border-[#1a6cff] p-5 rounded-full">
              100%
            </div>
            <div className="flex justify-between items-start gap-3 flex-col">
              <h2 className="text-xl font-bold">Profile completeness</h2>
              <p className="text-slate-400 text-sm">
                Complete profiles get more online bookings.
              </p>
            </div>
          </div>
          <div className="flex justify-between items-start flex-col gap-1">
            <p className="text-slate-400 uppercase text-xs font-bold">
              STILL MISSING
            </p>
            {steelMissing.map((ele, key) => {
              return (
                <p
                  key={key}
                  className="flex justify-between items-center gap-2 text-base capitalize"
                >
                  <span className="bg-amber-400 w-2 h-2 rounded-full" />
                  {ele}
                </p>
              );
            })}
          </div>
        </div>

        <div className="w-full p-3 sm:p-5 bg-white shadow-xl rounded-2xl flex justify-between items-start flex-col gap-5">
          <h2>How patients see it</h2>
          <div className="w-full p-3 sm:p-5 rounded-xl flex flex-col justify-between items-start gap-5 border border-slate-300">
            <div className="flex justify-between items-center gap-3">
              <div className="text-[#1a6cff] bg-blue-300 border border-blue-400 p-3 rounded-2xl">
                <LuHospital size={50} />
              </div>
              <div className="flex justify-between items-start gap-3 flex-col">
                <h2 className="text-xl font-bold">{clinic.name}</h2>
                <p className="text-slate-400 text-sm">
                  {clinic.city} . {clinic.address}
                </p>
              </div>
            </div>
            <div className="flex justify-between items-start gap-3">
              {clinic.branch.map((ele, key) => {
                return (
                  <p
                    key={key}
                    className="text-sm text-[#1a6cff] bg-blue-300 border border-blue-400 py-1 px-2.5 rounded-lg"
                  >
                    {ele}
                  </p>
                );
              })}
            </div>
            <ButtonBlue
              text="Book an appointment"
              action={() => {}}
              Icon={LuNotepadText}
            />
          </div>
        </div>

        <div className="w-full p-3 sm:p-5 bg-white shadow-xl rounded-2xl flex justify-between items-start flex-col gap-3">
          <div>
            <h2 className="text-xl font-bold">
              General <span className="text-[#1a6cff]">information</span>
            </h2>
            <p className="text-slate-500 text-sm">
              The name and legal details of your clinic.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="w-full col-span-2">
              <Input
                id="Clinic-name"
                label="Clinic name"
                setValue={setName}
                value={name}
                placeholder="Enter your name"
              />
            </div>
            <div className="w-full col-span-2">
              <div className="flex justify-between items-start flex-col gap-1.5">
                <p className="text-sm font-semibold text-[#34446A]">
                  Specialities offered
                </p>
                <div className="flex justify-between items-center gap-4">
                  {specialtiesAvailable.map((ele, key) => {
                    return (
                      <div
                        key={key}
                        className={`text-sm flex justify-between items-center gap-1 border ${isIn(ele.value) ? "text-blue-600 bg-blue-100 border-blue-400" : "text-slate-600 bg-slate-100 border border-slate-400"} py-1 px-2.5 rounded-lg cursor-pointer`}
                        onClick={() => handleSpecialties(ele.value)}
                      >
                        <p>{ele.label}</p>
                        <div
                          className={`${isIn(ele.value) ? "visible" : "invisible:"} transition duration-300`}
                        >
                          <LuX />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="w-full col-span-2">
              <Textarea
                id="description"
                label="About the clinic"
                setValue={setName}
                value={name}
                placeholder="Two or three sentences patients read on your public page."
              />
            </div>
          </div>
        </div>

        <div className="w-full p-3 sm:p-5 bg-white shadow-xl rounded-2xl flex justify-between items-start flex-col gap-3">
          <div>
            <h2 className="text-xl font-bold">
              Contact <span className="text-[#1a6cff]">location</span>
            </h2>
            <p className="text-slate-500 text-sm">
              How patients reach and find you.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="w-full col-span-2">
              <Input
                id="Phoner"
                label="Phone number"
                setValue={setName}
                value={name}
                placeholder="Enter your Phone number"
              />
              <Input
                id="Email"
                label="Email"
                setValue={setName}
                value={name}
                placeholder="ex: contact@alamal-clinic.ma"
              />
            </div>
            <div className="w-full col-span-2">
              <Input
                id="Website"
                label="Website (optional)"
                setValue={setName}
                value={name}
                placeholder="www."
              />
            </div>
            <div className="w-full col-span-2">
              <Input
                id="city"
                label="City:"
                setValue={setName}
                value={name}
                placeholder="city"
              />
              <Input
                id="address"
                label="Street address:"
                setValue={setName}
                value={name}
                placeholder="ex: 12 Rue Ibn Sina, Maarif"
              />
            </div>
            <div className="w-full col-span-2">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2093.1946914417963!2d-7.555651824623455!3d33.55681409810398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda633302fdaaaab%3A0x5c416efa72c15d10!2z2K3Yr9mK2YLYqSDYrdmKINmE2KfZhNipINmF2LHZitmF!5e1!3m2!1sen!2sma!4v1792420360749!5m2!1sen!2sma" width="600" height="450" style={{"border": 0, allowfullscreen: "", loading: "lazy", "referrerpolicy": "strict-origin-when-cross-origin"}}></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
