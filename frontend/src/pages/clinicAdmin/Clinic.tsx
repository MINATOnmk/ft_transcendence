import { LuEye, LuHospital, LuSave } from "react-icons/lu";
import logo from "../../assets/images/logo.png";
import { ButtonBlue, ButtonWhite } from "../../components/UI/Button";
import { useState } from "react";

export default function ClinicPage() {
    const [ name, setName ] = useState('');
  return (
    <>
      <div className="p-3 sm:p-5 flex flex-col justify-between items-center gap-10">
        <div className="w-full p-3 sm:p-5 shadow-xl rounded-2xl flex justify-between items-center gap-3">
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
        <div className="w-full grid grid-cols-3 gap-5">
          <div className="col-span-2">
            <div className="w-full rounded-2xl shadow-2xl py-1.5 px-4 flex justify-between items-center gap-5">
                <div>
                    <h2 className="text-xl font-bold">General <span className="text-[#1a6cff]">information</span></h2>
                    <p className="text-slate-500 text-sm">The name and legal details of your clinic.</p>
                </div>
                <div className="grid grid-cols-2 gap-2">


                </div>

            </div>
          </div>
          <div className="col-span-1">
            <div className="w-full h-10 shadow-2xl"></div>
          </div>
        </div>
      </div>
    </>
  );
}
