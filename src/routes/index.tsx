import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  CalendarCheck,
  FileSignature,
  Home as HomeIcon,
  Languages,
  MessagesSquare,
  ShieldCheck,
  Stamp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";

import skyline from "@/assets/abu-dhabi-skyline.jpg";
import office from "@/assets/consultation-office.jpg";

import {
  amendmentQuotation,
  completionDays,
  formatAed,
  nonPerformanceRefundPercent,
  tradeNameNote,
} from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TAQWEET | Business Setup & License Services in Abu Dhabi" },
      {
        name: "description",
        content:
          "Start, amend or transfer your commercial license in Abu Dhabi with TAQWEET. Business services, legal translation and license transactions.",
      },
      {
        property: "og:title",
        content: "TAQWEET | Business Setup & License Services in Abu Dhabi",
      },
      {
        property: "og:description",
        content:
          "Business services and commercial license transactions in Abu Dhabi, UAE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  {
    icon: Briefcase,
    title: "Business Services",
    text: "End-to-end support for setting up and running your company in Abu Dhabi.",
  },
  {
    icon: MessagesSquare,
    title: "Consultation",
    text: "Clear guidance on activities, licensing and the right path for your business.",
  },
  {
    icon: Languages,
    title: "Legal Translation",
    text: "Accurate Arabic and English translation of legal and business documents.",
  },
  {
    icon: HomeIcon,
    title: "Home Services",
    text: "Government transactions handled for you without leaving your home or office.",
  },
  {
    icon: Stamp,
    title: "License Transactions",
    text: "New licenses, renewals, amendments and transfers of commercial licenses.",
  },
];

const steps = [
  {
    title: "Consultation",
    text: "Tell us about your business and we confirm the exact transaction you need.",
  },
  {
    title: "Trade names & documents",
    text: `Share your documents and UAE Pass access. ${tradeNameNote}`,
  },
  {
    title: "Approvals & filing",
    text: "We follow up trade name, initial approval, MOA and departmental steps.",
  },
  {
    title: "License delivered",
    text: `All transactions completed within ${completionDays} working days.`,
  },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink">
        <img
          src={skyline}
          alt="Abu Dhabi skyline along the Corniche at sunset"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
          width={1536}
          height={1024}
        />

        <div className="absolute inset-0 -z-10 bg-hero-overlay" />

        <div className="container-site grid items-center gap-12 py-20 md:py-28">
          <div className="animate-rise max-w-4xl">
            <p className="eyebrow-light">
              Abu Dhabi · United Arab Emirates
            </p>

            <h1 className="mt-6 text-5xl text-ink-foreground md:text-7xl">
              Business setup in Abu Dhabi,{" "}
              <em className="text-gradient-gold not-italic">
                handled with commitment.
              </em>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-muted">
              From trade names to license transfers, TAQWEET follows up every
              transaction so you can focus on building your business.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="outlineLight" size="xl">
                <Link to="/license-services">
                  View License Pricing
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-b bg-card">
        <div className="container-site">
          <div className="grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              {
                icon: CalendarCheck,
                value: `${completionDays} days`,
                label: "Working days to complete all transactions",
              },
              {
                icon: ShieldCheck,
                value: `${nonPerformanceRefundPercent}%`,
                label:
                  "Refund of the full amount in case of non-performance",
              },
              {
                icon: FileSignature,
                value: "5",
                label: "Service lines under one roof",
              },
            ].map((h) => (
              <div
                key={h.label}
                className="flex items-center gap-5 px-2 py-8 md:px-8"
              >
                <h.icon
                  className="size-8 shrink-0 text-gold-deep"
                  strokeWidth={1.25}
                />

                <div>
                  <p className="font-display text-4xl">{h.value}</p>
                  <p className="text-sm text-muted-foreground">
                    {h.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="What we do"
              title="Premium services for every business transaction"
              intro="One trusted partner for the paperwork, approvals and follow-ups that move your business forward."
            />

            <Button asChild variant="outlineInk" size="lg">
              <Link to="/business-services">
                All business services <ArrowRight />
              </Link>
            </Button>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link
                key={s.title}
                to={
                  s.title === "License Transactions"
                    ? "/license-services"
                    : "/business-services"
                }
                className="service-card group p-8"
              >
                <span className="font-display text-sm text-muted-foreground">
                  0{i + 1}
                </span>

                <s.icon
                  className="mt-6 size-9 text-gold-deep"
                  strokeWidth={1.25}
                />

                <h3 className="mt-6 text-2xl">{s.title}</h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.text}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm text-gold-deep">
                  Learn more{" "}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}

            <div className="flex flex-col justify-between rounded-lg bg-ink p-8 text-ink-foreground">
              <div>
                <p className="eyebrow-light">Featured package</p>
                <h3 className="mt-4 text-2xl">
                  {amendmentQuotation.title}
                </h3>
              </div>

              <div className="mt-8">
                <p className="text-sm text-ink-muted">
                  All-inclusive total
                </p>

                <p className="font-display text-5xl text-gradient-gold">
                  AED {formatAed(amendmentQuotation.total)}
                </p>

                <Button asChild variant="gold" className="mt-6">
                  <Link to="/license-services">
                    See full breakdown
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-sand py-24">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <img
              src={office}
              alt="TAQWEET advisor reviewing documents with a client in Abu Dhabi"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-card"
              loading="lazy"
              width={1536}
              height={1024}
            />

            <div className="absolute -bottom-6 left-6 rounded-md bg-ink px-6 py-4 text-ink-foreground shadow-card">
              <p className="font-display text-xl italic text-gold-light">
                “We trust in commitment.”
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="How it works"
              title="A clear path from first call to license"
            />

            <ol className="mt-10 space-y-8">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold font-display text-lg text-gold-deep">
                    {i + 1}
                  </span>

                  <div>
                    <h3 className="text-2xl">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}