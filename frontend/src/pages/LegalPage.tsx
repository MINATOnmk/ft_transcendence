import type { ReactNode } from "react";
import { Separator } from "@/components/ui/separator";

// Page wrapper: title, date, and the content below.
export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated: {new Date().getDate()}/{new Date().getMonth() + 1}/{new Date().getFullYear()}
      </p>
      <Separator className="my-6" />
      <div className="space-y-8">{children}</div>
    </main>
  );
}

// One section: a heading and some text.
export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3 leading-7">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

// A bullet list with simple styling.
export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-1 pl-6">{children}</ul>;
}

// A link to the contact email.
export function ContactLink() {
  return (
    <a
    //   href={`mailto:${LEGAL.contactEmail}`}
      className="underline underline-offset-4"
    >
      test@gmail.com
    </a>
  );
}
