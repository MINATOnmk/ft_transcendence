import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-semibold text-[#1a6cfe]">404</p>
      <h1 className="mt-4 font-medium text-[2.5rem]/none tracking-[-0.02em]">
        Page not found
      </h1>
      <p className="mt-6 max-w-sm text-muted-foreground">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
        have been moved or deleted.
      </p>
      <div className="mt-10 flex gap-3">
        <Button
          size="lg"
          className="cursor-pointer rounded-lg bg-[#1a6cfe] text-white hover:bg-[#1a6cfe]/90"
          nativeButton={false}
          render={<Link to="/" />}
        >
          Go home
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="cursor-pointer rounded-lg"
          nativeButton={false}
          render={<Link to="/dashboard" />}
        >
          Go to my dashboard
        </Button>
      </div>
    </div>
  );
}
