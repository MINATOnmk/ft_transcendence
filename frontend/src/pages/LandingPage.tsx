import {
  LuAlignVerticalJustifyEnd,
  LuArrowUpRight,
  LuCalendarCheck,
  LuCircleCheck,
  LuCirclePlay,
  LuClock,
  LuFiles,
  LuRocket,
  LuShieldCheck,
  LuUsers,
} from "react-icons/lu";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Title } from "../components/custom-ui/Title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/images/hero-background.png";
import heroPic from "@/assets/images/clinic-hero.webp";
import CTAPic from "@/assets/images/clinic-reception.webp";
import onlineBookingPic from "@/assets/images/clinic-booking.webp";
import doctorWorkspacePic from "@/assets/images/clinic-workspace.webp";

const ABOUT_POINTS = [
  {
    icon: <LuUsers className="size-6" />,
    title: "Made for the whole clinic.",
    text: "Patients, doctors and reception each get their own simple space.",
  },
  {
    icon: <LuClock className="size-6" />,
    title: "Less waiting, less paperwork.",
    text: "Online booking and digital patient files replace phone calls and paper.",
  },
  {
    icon: <LuRocket className="size-6" />,
    title: "Simple to start.",
    text: "No installation. Open the site, sign up and you are ready.",
  },
];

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
    textColor: "text-green-600",
    bgColor: "bg-green-200",
    icon: <LuCalendarCheck />,
    title: "Complete Management",
    description:
      "Manage patients, doctors and appointments in one place.",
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
      "Track appointments, patients seen and clinic activity at a glance.",
  },
  {
    textColor: "text-red-600",
    bgColor: "bg-red-200",
    icon: <LuShieldCheck />,
    title: "Secure & Private",
    description:
      "We protect your data with HTTPS, hashed passwords and role-based access. We never sell your data.",
  },
];

const ROLES = ["Patients", "Doctors", "Reception"];

export default function LandingPage() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }, [hash, key]);

  return (
    <>
      <section
        className="bg-slate-100 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="flex px-3 py-16 sm:py-20 lg:py-24 items-center justify-center overflow-hidden">
          <div className="container mx-auto grid w-full gap-12 lg:grid-cols-2">
            <div className="my-auto">
              <Badge
                className="bg-[#1a6cfe]/10 text-[#1a6cfe] px-3 py-1.5"
                variant="secondary"
              >
                <span className="font-extrabold">+</span> MODERN CLINIC MANAGEMENT
              </Badge>
              <h1 className="mt-6 font-medium text-4xl md:text-5xl">
                Simplify Healthcare <br />
                for <span className="text-[#1a6cfe]">Everyone</span>
              </h1>
              <p className="mt-4 text-slate-500 text-lg sm:mt-6 sm:text-xl/normal">
                ClinicFlow helps clinics manage patients, appointments and staff
                in one easy platform. Patients book online, doctors go{" "}
                paperless, and reception keeps every appointment organized.
              </p>
              <div className="mt-8 flex items-center gap-4 sm:mt-12">
                <Button
                  className="cursor-pointer rounded-lg bg-[#1a6cfe] text-white hover:bg-[#1a6cfe]/90"
                  size="lg"
                  nativeButton={false}
                  render={<Link to="/register" />}
                >
                  Get Started <LuArrowUpRight />
                </Button>
                <Button
                  className="cursor-pointer rounded-lg bg-white text-blue-500 hover:bg-blue-100"
                  size="lg"
                  variant="outline"
                  nativeButton={false}
                  render={<Link to="#how-it-works" />}
                >
                  <LuCirclePlay /> See how it works
                </Button>
              </div>
            </div>
            <img
              src={heroPic}
              alt="Two women talking across a table in a sunlit office"
              className="w-full rounded-xl bg-blue-500"
            />
          </div>
        </div>
      </section>

      <section id="about" className="bg-slate-100/40">
        <div className="flex py-16 sm:py-20 lg:py-24 items-center justify-center overflow-hidden">
            <div className="container mx-auto px-6">
            <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-16">
                <Title title={"about us"} subTitle={"About ClinicFlow"} />
                <p className="text-lg leading-relaxed text-slate-500">
                We are a modern clinic management system designed to make
                healthcare more accessible and efficient. Our goal is to connect
                patients, doctors and clinics through one simple and reliable
                platform.
                </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
                {ABOUT_POINTS.map((item) => (
                <div
                    key={item.title}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 "
                >
                    <div className="relative flex size-12 items-center justify-center rounded-xl bg-[#1a6cfe]/10 text-[#1a6cfe]">
                    {item.icon}
                    </div>

                    <h3 className="relative mt-6 text-lg font-bold text-slate-900">
                    {item.title}
                    </h3>
                    <p className="relative mt-2 leading-relaxed text-slate-500">
                    {item.text}
                    </p>
                </div>
                ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#1a6cfe] px-6 py-6 text-white sm:px-8 md:flex-row">
                <p className="text-center text-lg font-semibold md:text-left">
                One simple platform for everyone in the clinic.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                {ROLES.map((role) => (
                    <span
                    key={role}
                    className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur-sm"
                    >
                    {role}
                    </span>
                ))}
                </div>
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
                  Book an appointment from home in a few steps. You do not need to go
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
                ].map((ele, idx) => {
                  return (
                    <div
                      key={idx}
                      className="flex w-full items-stretch justify-center gap-3"
                    >
                      <div className="relative flex flex-col items-center justify-start">
                        <div
                          className={`z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-bold text-white ${
                            ele.id === 3 ? "bg-green-600" : "bg-blue-600"
                          }`}
                        >
                          {ele.id}
                        </div>
                        {ele.id !== 3 && (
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
              <img
                src={onlineBookingPic}
                alt="Two people reviewing a laptop screen"
                className="aspect-square w-full rounded-2xl bg-blue-900 shadow-xl"
              />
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
                      textBold: "Today's appointments at a glance.",
                      text: "See your schedule for the day in one place.",
                    },
                    {
                      textBold: "Chat built in.",
                      text: "Message reception in seconds.",
                    },
                    {
                      textBold: "Protected by roles.",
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
              <img
                src={doctorWorkspacePic}
                alt="Physician in a white coat outside the clinic"
                className="aspect-square w-full rounded-2xl bg-green-900 shadow-xl"
              />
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
              src={CTAPic}
            />

            <div className="relative isolate bg-linear-to-r from-blue-950/90 via-blue-950/75 to-blue-950/25 px-10 py-14">
              <h2 className="font-medium text-4xl text-white tracking-tight sm:text-[2.6rem]">
                READY TO GET STARTED?
              </h2>
              <p className="mt-4 max-w-lg text-lg text-white/85 md:text-xl/normal">
                Make healthcare simpler with ClinicFlow. Join clinics that want
                less waiting and less paperwork.
              </p>
              <Button
                className="mt-10 bg-white text-blue-500 hover:bg-blue-100 cursor-pointer border border-stone-200 font-bold"
                size="lg"
                nativeButton={false}
                render={<Link to="/register" />}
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
