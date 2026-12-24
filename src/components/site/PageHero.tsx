import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-page-overlay" />
      <div className="container-site py-24 md:py-32">
        <div className="max-w-3xl animate-rise">
          <p className="eyebrow-light">{eyebrow}</p>
          <h1 className="mt-5 text-5xl text-ink-foreground md:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
