import HeroPanel from "../components/UI/HeroPanel";
import LoginForm from "../components/UI/LoginForm";
import { Navbare } from "../components/UI/NavBar";


export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F8FF] text-[#0B1B3F]">
      <main className="mx-auto grid w-full max-w-[1000px] flex-1 items-center gap-12 px-6 py-8 lg:grid-cols-[350px_1fr] lg:gap-14 lg:px-8">
        <LoginForm />
        <HeroPanel />
      </main>
    </div>
  );
}