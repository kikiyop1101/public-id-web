import type { ReactNode } from "react";
import Container from "@/components/Container";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-cloud/50">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-8%] h-[360px] w-[360px] rounded-full bg-arch opacity-[0.10] blur-[90px]"
      />
      <Container className="py-16 sm:py-20 lg:py-24">
        <p className="text-sm font-semibold tracking-normal text-teal-700">
          {eyebrow}
        </p>
        <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[56px]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {description}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}
