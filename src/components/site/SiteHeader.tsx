import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { company, navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-ink text-ink-muted md:block">
        <div className="container-site flex h-9 items-center justify-between text-xs tracking-wide">
          <span>{company.legalName}</span>
          <div className="flex items-center gap-6">
            <a href={company.mobileHref} className="flex items-center gap-2 hover:text-gold-light">
              <Phone className="size-3.5" /> {company.mobile}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-gold-light">
              <Mail className="size-3.5" /> {company.email}
            </a>
          </div>
        </div>
      </div>
      <div
        className={cn(
          "border-b bg-background/95 backdrop-blur transition-shadow",
          scrolled && "shadow-card",
        )}
      >
        <div className="container-site flex h-18 items-center justify-between gap-6 py-4">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeOptions={{ exact: true }}
                className="relative text-sm tracking-wide text-foreground/75 transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:after:absolute data-[status=active]:after:-bottom-1.5 data-[status=active]:after:left-0 data-[status=active]:after:h-px data-[status=active]:after:w-full data-[status=active]:after:bg-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button asChild variant="gold" size="lg">
              <Link to="/contact">Get a Consultation</Link>
            </Button>
          </div>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && (
          <nav className="border-t bg-background lg:hidden" aria-label="Mobile">
            <div className="container-site flex flex-col py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="border-b py-3.5 font-display text-xl text-foreground/80 last:border-0 data-[status=active]:text-gold-deep"
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild variant="gold" size="xl" className="mt-4">
                <Link to="/contact" onClick={() => setOpen(false)}>
                  Get a Consultation
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
