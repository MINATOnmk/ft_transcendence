import {
  LuAlignVerticalJustifyEnd,
  LuArrowUpRight,
  LuCalendarCheck,
  LuCircleCheck,
  LuCirclePlay,
  LuClock,
  LuFiles,
  LuShieldCheck,
} from "react-icons/lu";
import { Title } from "../components/custom-ui/Title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function LandingPage() {

  const FEATURES = [
    {
      textColor: "text-blue-600",
      bgColor: "bg-blue-200",
      icon: <LuCalendarCheck />,
      title: "Online Booking",
      description:
        "Patients book appointments from anywhere, at any time. No phone calls needed.",
    },
    {
      textColor: "text-amber-600",
      bgColor: "bg-amber-200",
      icon: <LuClock />,
      title: "Live Queue ",
      description:
        "Patients see how many people are ahead of them and get notified when they are next.",
    },
    {
      textColor: "text-green-600",
      bgColor: "bg-green-200",
      icon: <LuCalendarCheck />,
      title: "Complete Management",
      description:
        "Manage patients, doctors, appointments and clinic resources in one place.",
    },
    {
      textColor: "text-orange-600",
      bgColor: "bg-orange-200",
      icon: <LuFiles />,
      title: "Paperless Records",
      description:
        "History, allergies and medication are one click away for the doctor. No more paper files.",
    },
    {
      textColor: "text-purple-600",
      bgColor: "bg-purple-200",
      icon: <LuAlignVerticalJustifyEnd />,
      title: "Reports & Analytics",
      description:
        "Track waiting times, patients seen and clinic activity at a glance.",
    },
    {
      textColor: "text-red-600",
      bgColor: "bg-red-200",
      icon: <LuShieldCheck />,
      title: "Secure & Private",
      description:
        "Doctor access is protected with a PIN, and your data is kept safe and private.",
    },
  ];
  return (
    <>
      <section className="bg-slate-100">
        <div className="flex py-10 items-center justify-center overflow-hidden">
          <div className="container mx-auto grid w-full gap-12 px-6 py-12 lg:grid-cols-2 lg:py-0">
            <div className="my-auto">
              <Badge
                className=" bg-[#1a6cfe]/10 text-[#1a6cfe] px-3 py-1 font-semibold text-sm"
                variant="secondary"
              >
                + MODERN CLINIC MANAGEMENT
              </Badge>
              <h1 className="mt-6 font-medium text-4xl md:text-5xl">
                Simplify Healthcare <br />
                for <span className="text-[#1a6cfe]">Everyone</span>
              </h1>
              <p className="mt-4 text-slate-500 text-lg sm:mt-6 sm:text-xl/normal">
                ClinicFlow helps clinics manage patients, appointments and staff
                in one easy platform. Patients book online, doctors go{" "}
                paperless, and everyone knows who is next.
              </p>
              <div className="mt-8 flex items-center gap-4 sm:mt-12">
                <Button
                  className="cursor-pointer rounded-lg bg-[#1a6cfe] text-white hover:bg-[#1a6cfe]/90"
                  size="lg"
                >
                  Get Started <LuArrowUpRight />
                </Button>
                <Button
                  className="cursor-pointer rounded-lg bg-white text-blue-500 hover:bg-blue-100"
                  size="lg"
                  variant="outline"
                >
                  <LuCirclePlay /> See how it works
                </Button>
              </div>
            </div>
            <div className="aspect-video w-full rounded-xl bg-blue-500 lg:aspect-auto lg:h-[calc(70vh)] lg:w-250" />
          </div>
        </div>
      </section>

      <section className="bg-slate-100/40" id="about">
        <div className="flex py-10 sm:py-14 lg:py-20 items-center justify-center overflow-hidden">
          <div className="container mx-auto grid w-full gap-12 px-6 py-12 lg:grid-cols-3 lg:py-0">
            <div className="mt-auto aspect-video w-full rounded-xl bg-accent" />
            <div className="my-auto lg:col-span-2">
              <Title title={"about us"} subTitle={"About ClinicFlow"} />
              <p className="mt-4 text-slate-500 text-lg sm:mt-6 sm:text-lg/normal">
                We are a modern clinic management system designed to make{" "}
                healthcare more accessible and efficient. Our goal is to connect{" "}
                patients, doctors and clinics through one simple and reliable
                platform.
              </p>
              <ul className="mt-4 sm:mt-6 flex flex-col items-start justify-center gap-4">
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
                    <li key={idx} className="flex items-start gap-3 ">
                      <div className="mt-0.5 shrink-0 rounded-full bg-[#1a6cfe]/10 p-1.5 text-[#1a6cfe]">
                        <LuCircleCheck />
                      </div>
                      <p className="text-slate-500 sm:text-lg/normal">
                        <span className="font-bold text-black">
                          {ele.textBold}
                        </span>{" "}
                        {ele.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100" id="features">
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

            <div className="mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => (
                <div
                  className="flex flex-col rounded-xl border bg-card p-6"
                  key={feature.title}
                >
                  <div
                    className={`mb-5 flex h-10 w-10 items-center justify-center rounded-full ${feature.bgColor}`}
                  >
                    {feature.icon}
                  </div>
                  <span className="font-medium text-lg">{feature.title}</span>
                  <p className="mt-1 text-[15px] text-foreground/80">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100/40" id="how-it-works">
        <div className="container mx-auto px-4 py-10 sm:py-14 lg:py-20">
          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:gap-15">
            <div className="flex w-full flex-1 flex-col items-start justify-center gap-6">
              <div className="flex flex-col items-start justify-center gap-4">
                <Title
                  title={"FOR PATIENTS"}
                  subTitle={"Online Booking for Patients"}
                  place={"start"}
                />
                <p className="max-w-xl text-base text-stone-600 sm:text-lg">
                  Book an appointment from home in a few steps. You do not need
                  to go <br />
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
                  is on <br />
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
              </div>
            </div>

            <div className="w-full max-w-sm shrink-0 rounded-2xl lg:max-w-md">
              <div className="aspect-square w-full rounded-2xl bg-green-900 shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100/40">
        <div className="container mx-auto px-0 py-20 sm:px-6">
          <div className="relative mx-auto overflow-hidden sm:rounded-xl sm:shadow-lg border border-border/80">
            <img
              alt=""
              className="absolute inset-0 size-full object-cover"
              src="/images/ascii-art.png"
            />

            <div className="relative isolate bg-linear-to-r from-black to-black/50 px-10 py-14">
              <h2 className="font-medium text-4xl text-white tracking-tight sm:text-[2.6rem]">
                READY TO GET STARTED?
              </h2>
              <p className="mt-4 max-w-lg text-lg text-white/85 md:text-xl/normal">
                Make healthcare simpler with ClinicFlow
                Join clinics that want less waiting and less paperwork.
              </p>
              <Button
                className="mt-10 cursor-pointer rounded-lg bg-[#1a6cfe] text-white hover:bg-[#1a6cfe]/90"
                size="lg"
              >
                Get Started <LuArrowUpRight />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
