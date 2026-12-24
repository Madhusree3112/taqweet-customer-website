import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { Logo } from "./Logo";
import { company, navLinks, serviceLines } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-muted">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo tone="light" />
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-gold-light">{company.tagline}</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            {company.legalName}
            <br />
            <span dir="rtl" lang="ar" className="mt-1 block text-left">
              {company.legalNameAr}
            </span>
          </p>
        </div>
        <div className="md:col-span-3">
          <h3 className="font-sans text-xs font-medium uppercase tracking-[0.25em] text-ink-foreground">
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <h3 className="font-sans text-xs font-medium uppercase tracking-[0.25em] text-ink-foreground">
            Get in touch
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Phone className="size-4 text-gold" />
              <a href={company.mobileHref} className="hover:text-gold-light">{company.mobile}</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 text-gold" />
              <a href={company.landlineHref} className="hover:text-gold-light">{company.landline}</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 text-gold" />
              <a href={`mailto:${company.email}`} className="hover:text-gold-light">{company.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <Globe className="size-4 text-gold" /> {company.website}
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="size-4 text-gold" /> {company.location}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>{serviceLines.join("  |  ")}</p>
          <p>© {new Date().getFullYear()} TAQWEET. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
