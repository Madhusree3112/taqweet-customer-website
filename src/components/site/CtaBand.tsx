import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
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
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="gold" size="xl">
            <Link to="/contact">Get a Consultation</Link>
          </Button>
          <Button asChild variant="outlineLight" size="xl">
            <a href={company.mobileHref}>
              <Phone /> {company.mobile}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
