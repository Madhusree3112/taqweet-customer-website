import { createFileRoute } from "@tanstack/react-router";
import { Eye, Handshake, Scale, Timer } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";
import skyline from "@/assets/abu-dhabi-skyline.jpg";
import office from "@/assets/consultation-office.jpg";
import { company, completionDays, nonPerformanceRefundPercent, serviceLines } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About TAQWEET | Transactions Followup Services, Abu Dhabi" },
      {
        name: "description",
        content:
          "TAQWEET Transactions Followup Services O.P.C L.L.C. is an Abu Dhabi company built on one promise: we trust in commitment.",
      },
      { property: "og:title", content: "About TAQWEET | Abu Dhabi" },
      { property: "og:description", content: "An Abu Dhabi transactions follow-up company built on commitment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { icon: Handshake, title: "Commitment", text: "Our name and our promise: every transaction is followed through to the end." },
  { icon: Eye, title: "Transparency", text: "Itemised quotations, so you see every fee before we begin." },
  { icon: Timer, title: "Timeliness", text: `Transactions completed within ${completionDays} working days.` },
  { icon: Scale, title: "Accountability", text: `If we don't perform, we refund ${nonPerformanceRefundPercent}% of the full amount.` },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>We trust in <span className="text-gradient-gold">commitment</span></>}
        intro="TAQWEET helps individuals and companies complete their business and license transactions in Abu Dhabi with care and precision."
        image={skyline}
      />

      <section className="py-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <img
            src={office}
            alt="TAQWEET team meeting a client in Abu Dhabi"
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-card"
            loading="lazy"
            width={1536}
            height={1024}
          />
          <div>
            <SectionHeading eyebrow="Who we are" title="Your partner for transactions in the UAE" />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              {company.legalName} is based in Abu Dhabi. We follow up government and business transactions on behalf
              of our clients — from trade name reservation and initial approvals to license renewals, amendments and
              transfers.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our team works across {serviceLines.length} service lines: {serviceLines.join(", ")}.
            </p>
            <p dir="rtl" lang="ar" className="mt-8 border-r-2 border-gold pr-4 font-display text-2xl">
              {company.legalNameAr}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Our values" title="What guides our work" align="center" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="service-card p-8">
                <v.icon className="size-9 text-gold-deep" strokeWidth={1.25} />
                <h3 className="mt-6 text-2xl">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
