import { createFileRoute } from "@tanstack/react-router";
import { Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ConsultationForm } from "@/components/site/ConsultationForm";
import skyline from "@/assets/uae-skyline.jpg";
import { company, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact TAQWEET | Get a Consultation in Abu Dhabi" },
      {
        name: "description",
        content: `Get a consultation with TAQWEET in Abu Dhabi. Call ${company.mobile}, email ${company.email} or message us on WhatsApp.`,
      },
      { property: "og:title", content: "Contact TAQWEET | Get a Consultation" },
      { property: "og:description", content: "Call, email or WhatsApp TAQWEET in Abu Dhabi for a consultation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const channels = [
  { icon: Phone, label: "Mobile", value: company.mobile, href: company.mobileHref },
  { icon: Phone, label: "Office", value: company.landline, href: company.landlineHref },
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: MessageCircle, label: "WhatsApp", value: company.mobile, href: whatsappLink("Hello TAQWEET") },
  { icon: Globe, label: "Website", value: company.website, href: `https://${company.website}` },
  { icon: MapPin, label: "Location", value: company.location },
];

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Get a consultation"
        intro="Tell us what you need and an advisor will guide you through the next steps."
        image={skyline}
      />
      <section className="py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Reach us directly</p>
            <h2 className="mt-4 text-4xl">We're here to help</h2>
            <span className="gold-rule mt-6" />
            <ul className="mt-10 space-y-4">
              {channels.map((c) => {
                const body = (
                  <>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                      <c.icon className="size-4.5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.label}</span>
                      <span className="text-lg">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-4 rounded-md border bg-card p-4 transition-colors hover:border-gold"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-md border bg-card p-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-gold/30 bg-card p-8 shadow-card md:p-10">
              <p className="eyebrow">Consultation request</p>
              <h2 className="mt-3 text-3xl md:text-4xl">Send us your details</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Share a few details and our team will contact you.
              </p>
              <ConsultationForm className="mt-8" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
