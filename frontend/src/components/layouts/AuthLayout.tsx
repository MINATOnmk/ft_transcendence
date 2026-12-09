import type { ReactNode } from "react";

// Centered single-card layout shared by the forgot / reset password pages
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F8FF] text-[#0B1B3F]">
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-[440px]">{children}</div>
      </main>
    </div>
  );
}