import logo from "../../assets/images/logo.png";

export default function ClinicPage() {
  return (
    <>
      <div className="p-3 sm:p-5">
        <div className="w-full p-3 sm:p-5 shadow-xl rounded-2xl flex justify-between items-center gap-3">
          <div className="w-full flex justify-between items-center">
            <div className="flex justify-between items-start gap-3">
              <img className={`w-24`} src={logo} alt="logo" />
              <div className="flex flex-col justify-start items-start gap-3">
                <h1 className="capitalize text-5xl">
                  Clinic <span className="text-[#1a6cff]">profile</span>
                </h1>
                <p className="text-slate-600">
                  What patients see when they find and book your clinic online.
                </p>
              </div>
            </div>
            <div className="flex justify-between items-start gap-3">
              <div className="border text-green-700 p-2 rounded-2xl">
                <span className="rounded-full border-2 border-green-700"></span>
                <span>Visible to patients</span>
              </div>
              <div className="border">
                <span></span>
                <span>preview public page</span>
              </div>
              <div className="border">
                <span></span>
                <span>save changes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
