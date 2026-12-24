import { Phone } from "lucide-react";
import { company } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="bg-ink">
      <div className="container-site flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="eyebrow-light">{company.tagline}</p>
          <h2 className="mt-4 text-4xl text-ink-foreground md:text-5xl">
            Ready to move your business forward in Abu Dhabi?
          </h2>
        </div>

        <a
          href={company.mobileHref}
          className="inline-flex items-center gap-3 rounded-md border border-gold/60 px-6 py-4 text-base font-medium text-ink-foreground transition-colors hover:bg-ink-foreground/10"
        >
          <Phone className="size-5 text-gold" />
          {company.mobile}
        </a>
      </div>
    </section>
  );
}