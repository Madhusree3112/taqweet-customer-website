import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Check, Home as HomeIcon, Languages, MessagesSquare, Stamp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import skyline from "@/assets/uae-skyline.jpg";
import office from "@/assets/consultation-office.jpg";

export const Route = createFileRoute("/business-services")({
  head: () => ({
    meta: [
      { title: "Business Services in Abu Dhabi | TAQWEET" },
      {
        name: "description",
        content:
          "Business services, consultation, legal translation and home services for companies and individuals in Abu Dhabi, UAE.",
      },
      { property: "og:title", content: "Business Services in Abu Dhabi | TAQWEET" },
      {
        property: "og:description",
        content: "Consultation, legal translation, home services and business support in Abu Dhabi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BusinessServices,
});

const services = [
  {
    icon: Briefcase,
    title: "Business Services",
    text: "Practical support for entrepreneurs and companies setting up or operating in Abu Dhabi.",
    points: ["Company setup guidance", "Transaction follow-up with authorities", "Document preparation and submission"],
  },
  {
    icon: MessagesSquare,
    title: "Consultation",
    text: "One-to-one advice to help you choose the right structure, activity and licensing route.",
    points: ["Business activity selection", "License type and requirements", "Cost planning before you commit"],
  },
  {
    icon: Languages,
    title: "Legal Translation",
    text: "Clear, accurate translation of legal and commercial documents between Arabic and English.",
    points: ["Contracts and MOAs", "Personal and corporate documents", "Documents for government submission"],
  },
  {
    icon: HomeIcon,
    title: "Home Services",
    text: "We handle your government transactions so you don't need to visit offices in person.",
    points: ["Transactions on your behalf", "Ongoing status updates", "Delivery of completed documents"],
  },
];

function BusinessServices() {
  return (
    <>
      <PageHero
        eyebrow="Business Services"
        title="Everything your business needs, followed up for you"
        intro="TAQWEET brings consultation, translation and transaction follow-up together, so every step is handled by one committed team."
        image={skyline}
      />

      <section className="py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our services"
            title="Premium support at every stage"
            align="center"
            intro="Choose a single service or let us manage the whole journey."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <article key={s.title} className="service-card p-8 md:p-10">
                <div className="flex items-start justify-between">
                  <s.icon className="size-10 text-gold-deep" strokeWidth={1.25} />
                  <span className="font-display text-5xl text-border">0{i + 1}</span>
                </div>
                <h2 className="mt-8 text-3xl">{s.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                <ul className="mt-6 space-y-2.5 border-t pt-6">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm">
                      <Check className="size-4 text-gold-deep" /> {p}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outlineInk" className="mt-8">
                  <Link to="/contact">
                    Enquire about {s.title.toLowerCase()} <ArrowRight />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow-light">License Transactions</p>
            <h2 className="mt-4 text-4xl text-ink-foreground md:text-5xl">
              Amending or transferring a commercial license?
            </h2>
            <span className="gold-rule mt-6" />
            <p className="mt-6 leading-relaxed text-ink-muted">
              See the full price breakdown, the documents you need and our terms for amendment and transfer of a
              commercial license.
            </p>
            <Button asChild variant="gold" size="xl" className="mt-8">
              <Link to="/license-services">
                <Stamp /> View License Services
              </Link>
            </Button>
          </div>
          <img
            src={office}
            alt="Advisor and client reviewing business documents"
            className="aspect-[4/3] w-full rounded-lg object-cover"
            loading="lazy"
            width={1536}
            height={1024}
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
