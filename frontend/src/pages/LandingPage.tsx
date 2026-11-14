import { useNavigate } from "react-router-dom";
import {
  LuAlignVerticalJustifyEnd,
  LuCalendar,
  LuCalendarCheck,
  LuCircleCheck,
  LuClock,
  LuFiles,
  LuPlus,
  LuShieldCheck,
  LuStethoscope,
  LuUser,
  LuUsers,
} from "react-icons/lu";
import { Title } from "../components/custom-ui/Title";
import { ButtonBlue, ButtonWhite } from "@/components/custom-ui/Buttons";

export default function LandingPage() {
  const navigate = useNavigate();

  const featuresCard = [
    {
      textColor: "text-blue-600",
      bgColor: "bg-blue-200",
      icon: <LuCalendarCheck />,
      title: "Online Booking",
      body: "Patients book appointments from anywhere, at any time. No phone calls needed.",
    },
    {
      textColor: "text-amber-600",
      bgColor: "bg-amber-200",
      icon: <LuClock />,
      title: "Live Queue ",
      body: "Patients see how many people are ahead of them and get notified when they are next.",
    },
    {
      textColor: "text-green-600",
      bgColor: "bg-green-200",
      icon: <LuCalendarCheck />,
      title: "Complete Management",
      body: "Manage patients, doctors, appointments and clinic resources in one place.",
    },
    {
      textColor: "text-orange-600",
      bgColor: "bg-orange-200",
      icon: <LuFiles />,
      title: "Paperless Records",
      body: "History, allergies and medication are one click away for the doctor. No more paper files.",
    },
    {
      textColor: "text-purple-600",
      bgColor: "bg-purple-200",
      icon: <LuAlignVerticalJustifyEnd />,
      title: "Reports & Analytics",
      body: "Track waiting times, patients seen and clinic activity at a glance.",
    },
    {
      textColor: "text-red-600",
      bgColor: "bg-red-200",
      icon: <LuShieldCheck />,
      title: "Secure & Private",
      body: "Doctor access is protected with a PIN, and your data is kept safe and private.",
    },
  ];
  return (
    <>
      <section className="bg-slate-100">
        <div className="container mx-auto px-4 py-10 sm:py-14 lg:py-20">
          <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-8">
            <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center lg:items-start lg:gap-15 lg:text-left">
              <div className="flex flex-col items-center justify-center gap-5 lg:items-start">
                <div className="flex w-fit items-center gap-1.5 rounded-full bg-blue-200 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#1a6cfe]">
                  <LuPlus />
                  <p>MODERN CLINIC MANAGEMENT</p>
                </div>
                <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Simplify Healthcare <br />
                  for <span className="text-[#1a6cfe]">Everyone</span>
                </h1>
                <p className="mx-auto max-w-xl text-base text-stone-600 sm:text-lg lg:mx-0">
                  ClinicFlow helps clinics manage patients, appointments and{" "}
                  <br className="hidden lg:block" />
                  staff in one easy platform. Patients book online, doctors go{" "}
                  <br className="hidden lg:block" />
                  paperless, and everyone knows who is next.
                </p>
              </div>

              <div className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row lg:justify-start">
                <ButtonBlue
                  text={"Get Started"}
                  action={() => navigate("/sign-up")}
                />
                <ButtonWhite
                  text={"See how it works"}
                  action={() => navigate("/log-in")}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
                <div className="flex items-center gap-2">
                  <div className="rounded-md bg-white p-2 text-[#1a6cfe] shadow-sm">
                    <LuCalendar />
                  </div>
                  <p className="text-sm text-stone-600">Online Booking</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="rounded-md bg-white p-2 text-[#1a6cfe] shadow-sm">
                    <LuUsers />
                  </div>
                  <p className="text-sm text-stone-600">Patient Management</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="rounded-md bg-white p-2 text-[#1a6cfe] shadow-sm">
                    <LuShieldCheck />
                  </div>
                  <p className="text-sm text-stone-600">Secure & Reliable</p>
                </div>
              </div>
            </div>

            <div className="w-full max-w-sm shrink-0 rounded-2xl lg:max-w-md">
              <div className="aspect-square w-full rounded-2xl bg-blue-900 shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100/40">
        <div className="container mx-auto px-4 py-10 sm:py-14 lg:py-20">
          <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-8">
            <div className="w-full max-w-sm shrink-0 rounded-2xl lg:max-w-md">
              <div className="aspect-square w-full rounded-2xl bg-blue-900 shadow-xl" />
            </div>

            <div className="flex w-full flex-1 flex-col items-start justify-center gap-8 lg:gap-15">
              <Title title={"about us"} subTitle={"About ClinicFlow"} />
              <p className="max-w-xl text-base text-stone-600 sm:text-lg">
                We are a modern clinic management system designed to make{" "}
                <br className="hidden lg:block" />
                healthcare more accessible and efficient. Our goal is to connect{" "}
                <br className="hidden lg:block" />
                patients, doctors and clinics through one simple and reliable
                platform.
              </p>
              <ul className="flex flex-col items-start justify-center gap-4">
                {[
                  {
                    textBold: "Made for the whole clinic.",
                    text: "Patients, doctors and reception each get their own simple space.",
                  },
                  {
                    textBold: "Less waiting, less paperwork.",
                    text: "Online booking and a live queue replace phone calls and paper files.",
                  },
                  {
                    textBold: "Simple to start.",
                    text: "No installation. Open the site, sign up and you are ready.",
                  },
                ].map((ele, idx) => {
                  return (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0 rounded-full bg-[#1a6cfe]/10 p-1.5 text-[#1a6cfe]">
                        <LuCircleCheck />
                      </div>
                      <p className="text-stone-600">
                        <span className="font-bold text-black">
                          {ele.textBold}
                        </span>{" "}
                        {ele.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
              <div>
                <ButtonWhite text={"Learn More"} action={() => navigate("/")} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100">
        <div className="container mx-auto px-4 py-10 sm:py-14 lg:py-20">
          <div className="flex flex-col items-center justify-center gap-10 lg:gap-15">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <Title
                title={"FEATURES"}
                subTitle={"Key Features"}
                place={"center"}
              />
              <p className="max-w-xl text-base text-stone-600 sm:text-lg">
                Everything your clinic needs to run smoothly, in one place.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuresCard.map((ele, idx) => {
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-start gap-3 rounded-2xl bg-white px-6 py-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-10"
                  >
                    <div
                      className={`${ele.bgColor} ${ele.textColor} shrink-0 rounded-xl p-3 text-2xl`}
                    >
                      {ele.icon}
                    </div>
                    <p className="text-lg font-bold sm:text-xl">{ele.title}</p>
                    <p className="text-base text-stone-600">{ele.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100/40">
        <div className="container mx-auto px-4 py-10 sm:py-14 lg:py-20">
          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:gap-15">
            {/* flex-1 + w-full: text column takes the remaining width instead of shrinking to its content */}
            <div className="flex w-full flex-1 flex-col items-start justify-center gap-6">
              <div className="flex flex-col items-start justify-center gap-4">
                <Title
                  title={"FOR PATIENTS"}
                  subTitle={"Online Booking for Patients"}
                  place={"start"}
                />
                <p className="max-w-xl text-base text-stone-600 sm:text-lg">
                  Book an appointment from home in a few steps. You do not need
                  to go <br className="hidden lg:block" />
                  to the clinic first, and there are no phone calls or waiting
                  lines.
                </p>
              </div>

              <div className="flex w-full flex-col items-start justify-center gap-4">
                {[
                  {
                    id: 1,
                    title: "Find a doctor",
                    text: "Search by name, speciality or city and see who is available.",
                  },
                  {
                    id: 2,
                    title: "Choose a date and time",
                    text: "Pick a free slot that works for you.",
                  },
                  {
                    id: 3,
                    title: "Confirm your booking",
                    text: "Get an instant confirmation. That is it, you are booked.",
                  },
                  {
                    id: 4,
                    title: "Follow your live queue",
                    text: "See how many patients are ahead of you and get notified when you are next, so you can wait wherever you like",
                  },
                ].map((ele, idx) => {
                  return (
                    <div
                      key={idx}
                      className="flex w-full items-stretch justify-center gap-3"
                    >
                      <div className="relative flex flex-col items-center justify-start">
                        <div
                          className={`z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-bold text-white ${
                            ele.id === 4 ? "bg-green-600" : "bg-blue-600"
                          }`}
                        >
                          {ele.id}
                        </div>
                        {ele.id !== 4 && (
                          <div className="absolute -bottom-4 left-1/2 top-12 w-0.5 -translate-x-1/2 bg-blue-200" />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col items-start justify-start pt-1">
                        <p className="text-base font-bold">{ele.title}</p>
                        <p className="text-base font-normal text-stone-600">
                          {ele.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <ButtonBlue
                  text={"Find a Doctor"}
                  action={() => navigate("/")}
                />
              </div>
            </div>

            <div className="w-full max-w-sm shrink-0 rounded-2xl lg:max-w-md">
              <div className="aspect-square w-full rounded-2xl bg-blue-900 shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-green-100/50">
        <div className="container mx-auto px-4 py-10 sm:py-14 lg:py-20">
          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:gap-15">
            <div className="flex w-full flex-1 flex-col items-start justify-center gap-6">
              <div className="flex flex-col items-start justify-center gap-4">
                <Title
                  title={"FOR DOCTORS"}
                  subTitle={"Manage your day without paperwork"}
                  place={"start"}
                />
                <p className="max-w-xl text-base text-stone-600 sm:text-lg">
                  Doctors get one clean dashboard. Everything about the patient
                  is on <br className="hidden lg:block" />
                  screen, so there is no need for paper files or notes.
                </p>
              </div>
              <div className="flex w-full flex-col items-start justify-center gap-6">
                <ul className="flex flex-col items-start justify-center gap-4">
                  {[
                    {
                      textBold: "Full patient file",
                      text: " Age, history, allergies, medication and vitals in one view.",
                    },
                    {
                      textBold: "One click to the next patient.",
                      text: "See who is waiting and call them in.",
                    },
                    {
                      textBold: "Breaks and chat built in.",
                      text: "Pause the queue and message reception in seconds.",
                    },
                    {
                      textBold: "Protected by PIN.",
                      text: "Only doctors can open the doctor workspace.",
                    },
                  ].map((ele, idx) => {
                    return (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="mt-0.5 shrink-0 rounded-full bg-[#1a8b4d]/10 p-1.5 text-[#1a8b4d]">
                          <LuCircleCheck />
                        </div>
                        <p className="text-stone-600">
                          <span className="font-bold text-black">
                            {ele.textBold}
                          </span>{" "}
                          {ele.text}
                        </p>
                      </li>
                    );
                  })}
                </ul>
                <div>
                  <div
                    className="flex cursor-pointer select-none items-center justify-center rounded-xl bg-[#1a8b4d] px-5 py-2 transition duration-200 hover:brightness-110 active:scale-95"
                    onClick={() => navigate("/")}
                  >
                    <p className="font-bold text-white">Staff portal</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full max-w-sm shrink-0 rounded-2xl lg:max-w-md">
              <div className="aspect-square w-full rounded-2xl bg-green-900 shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100/40">
        <div className="container mx-auto px-4 py-10 sm:py-14 lg:py-20">
          <div className="flex flex-col items-center justify-center gap-10 lg:gap-15">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <Title
                title={"WHY CHOOSE US"}
                subTitle={"Benefits for Everyone"}
                place={"center"}
              />
              <p className="max-w-xl text-base text-stone-600 sm:text-lg">
                One platform that makes life easier for patients, doctors and
                reception.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  textColor: "text-blue-600",
                  bgColor: "bg-blue-100",
                  icon: <LuUser />,
                  title: "For Patients",
                  body: [
                    "Book appointments online",
                    "Follow the live queue",
                    "View medical history",
                    "Receive reminders",
                  ],
                },
                {
                  textColor: "text-amber-600",
                  bgColor: "bg-amber-100",
                  icon: <LuStethoscope />,
                  title: "For Doctors",
                  body: [
                    "Manage your schedule",
                    "Access patient records",
                    "No more paperwork",
                    "Call the next patient in one click",
                  ],
                },
                {
                  textColor: "text-green-600",
                  bgColor: "bg-green-100",
                  icon: <LuUsers />,
                  title: "For Reception",
                  body: [
                    "Check in arriving patients",
                    "Manage the live waiting queue",
                    "Register walk-in patients",
                    "Chat with the doctor",
                  ],
                },
              ].map((ele, idx) => {
                return (
                  <div
                    key={idx}
                    className={`${ele.bgColor} flex flex-col items-start gap-3 rounded-2xl px-6 py-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-10 sm:last:col-span-2 lg:last:col-span-1`}
                  >
                    <div
                      className={`bg-white ${ele.textColor} shrink-0 rounded-xl p-3 text-2xl`}
                    >
                      {ele.icon}
                    </div>
                    <p className="text-lg font-bold sm:text-xl">{ele.title}</p>
                    <ul className="flex w-full flex-col items-start gap-2">
                      {ele.body.map((ele, idx) => {
                        return (
                          <li key={idx} className="flex items-start gap-2">
                            <LuCircleCheck className="mt-1 shrink-0" />
                            <p>{ele}</p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100/40">
        <div className="container mx-auto px-4 py-10 sm:py-14 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#1a6cfe] p-6 sm:p-10 lg:flex-row lg:items-center lg:gap-5 lg:p-15">
            <div className="flex flex-1 flex-col items-start gap-3 text-white">
              <p className="text-sm uppercase tracking-wide opacity-90 sm:text-base">
                READY TO GET STARTED?
              </p>
              <h1 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Make healthcare simpler with ClinicFlow
              </h1>
              <p className="text-base opacity-90 sm:text-lg">
                Join clinics that want less waiting and less paperwork.
              </p>
            </div>

            <div className="flex w-full flex-col items-stretch gap-4 sm:flex-row sm:items-center lg:w-auto lg:shrink-0 lg:gap-5">
              <div
                className="flex flex-1 cursor-pointer select-none items-center justify-center rounded-xl border border-stone-200 bg-white px-6 py-2.5 text-[#1a6cfe] shadow-lg transition duration-200 hover:bg-stone-50 active:scale-95 sm:flex-none sm:px-8"
                onClick={() => navigate("/")}
              >
                <p className="text-lg font-extrabold text-[#1a6cfe] sm:text-xl">
                  Get Started
                </p>
              </div>
              <div
                className="flex flex-1 cursor-pointer select-none items-center justify-center rounded-xl border border-white bg-[#1a6cfe] px-6 py-2.5 transition duration-200 hover:bg-white/10 active:scale-95 sm:flex-none sm:px-8"
                onClick={() => navigate("/")}
              >
                <p className="text-lg font-extrabold text-white sm:text-xl">
                  Log in
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
