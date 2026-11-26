import BenefitsPanel from "../../components/custom-ui/BenefitsPanel";
import RegisterForm from "../../components/custom-ui/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F8FF] text-[#0B1B3F]">
      <main className="mx-auto grid items-center w-full max-w-250 flex-1 gap-12 px-6 py-8 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-14 lg:px-8">
        <BenefitsPanel />
        <RegisterForm />
      </main>
    </div>
  );
}
