import HeroPanel from "../../components/custom-ui/HeroPanel";
import LoginForm from "../../components/custom-ui/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-[#F5F8FF] text-[#0B1B3F]">
      <main className="mx-auto grid w-full max-w-250 flex-1 items-center px-6 py-8 lg:grid-cols-[350px_1fr] lg:gap-14 lg:px-8">
        <LoginForm />
        <HeroPanel />
      </main>
    </div>
  );
}
