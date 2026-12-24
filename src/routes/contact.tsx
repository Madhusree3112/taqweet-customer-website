import { createFileRoute } from "@tanstack/react-router";
import { Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import skyline from "@/assets/uae-skyline.jpg";
import { company, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact TAQWEET | Abu Dhabi" },
      {
        name: "description",
        content: `Contact TAQWEET in Abu Dhabi. Call ${company.mobile}, email ${company.email} or message us on WhatsApp.`,
      },
      { property: "og:title", content: "Contact TAQWEET | Abu Dhabi" },
      {
        property: "og:description",
        content: "Call, email or WhatsApp TAQWEET in Abu Dhabi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const channels = [
  {
    icon: Phone,
    label: "Mobile",
    value: company.mobile,
    href: company.mobileHref,
  },
  {
    icon: Phone,
    label: "Office",
    value: company.landline,
    href: company.landlineHref,
  },
  {
    icon: Mail,
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: company.mobile,
    href: whatsappLink("Hello TAQWEET"),
  },
  {
    icon: Globe,
    label: "Website",
    value: company.website,
    href: `https://${company.website}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: company.location,
  },
];

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Get in touch with TAQWEET"
        intro="Reach our team directly by phone, email or WhatsApp. We're here to help with your business and license transactions in Abu Dhabi."
        image={skyline}
      />

      <section className="py-24">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow">Reach us directly</p>
            <h2 className="mt-4 text-4xl">We're here to help</h2>
            <span className="gold-rule mt-6" />
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Connect with TAQWEET through any of the contact channels below.
              Our team is available to assist you.
            </p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((c) => {
              const body = (
                <>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                    <c.icon className="size-5" />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {c.label}
                    </span>
                    <span className="mt-1 block break-words text-lg">
                      {c.value}
                    </span>
                  </span>
                </>
              );

              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={
                        c.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        c.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex h-full items-center gap-4 rounded-md border bg-card p-5 transition-colors hover:border-gold"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex h-full items-center gap-4 rounded-md border bg-card p-5">
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}