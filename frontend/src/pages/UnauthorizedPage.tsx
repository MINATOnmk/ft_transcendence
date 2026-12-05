import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-semibold text-[#1a6cfe]">403</p>
      <h1 className="mt-4 font-medium text-[2.5rem]/none tracking-[-0.02em]">
        Access denied
      </h1>
      <p className="mt-6 max-w-sm text-muted-foreground">
        Sorry, you don&apos;t have permission to view this page. If you think
        this is a mistake, contact your clinic admin.
      </p>
      <div className="mt-10 flex gap-3">
        <Button
          size="lg"
          className="cursor-pointer rounded-lg bg-[#1a6cfe] text-white hover:bg-[#1a6cfe]/90"
          nativeButton={false}
          render={<Link to="/dashboard" />}
        >
          Go to my dashboard
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="cursor-pointer rounded-lg"
          nativeButton={false}
          render={<Link to="/" />}
        >
          Go home
        </Button>
      </div>
    </div>
  );
}
