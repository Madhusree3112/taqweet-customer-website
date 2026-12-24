import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, Check, FileText, IdCard, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { QuotationTable } from "@/components/site/QuotationTable";
import { CtaBand } from "@/components/site/CtaBand";
import documentsImg from "@/assets/license-documents.jpg";
import { amendmentQuotation, documentation, formatAed, terms, tradeNameNote } from "@/lib/site";

export const Route = createFileRoute("/license-services")({
  head: () => ({
    meta: [
      { title: "Commercial License Amendment & Transfer Abu Dhabi | TAQWEET" },
      {
        name: "description",
        content: `Amendment and transfer of a commercial license in Abu Dhabi: full price breakdown (AED ${formatAed(amendmentQuotation.total)}), required documents and terms.`,
      },
      { property: "og:title", content: "Commercial License Amendment & Transfer | TAQWEET" },
      {
        property: "og:description",
        content: "Transparent pricing, required documents and terms for license transactions in Abu Dhabi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LicenseServices,
});

function LicenseServices() {
  return (
    <>
      <PageHero
        eyebrow="License Services"
        title="Amendment and transfer of your commercial license"
        intro="Transparent pricing, a clear document checklist and fixed terms — so you know exactly what to expect."
        image={documentsImg}
      >
        <div className="mt-8 inline-flex items-baseline gap-3 rounded-md border border-gold/40 bg-ink/60 px-5 py-3">
          <span className="text-sm text-ink-muted">Total package</span>
          <span className="font-display text-3xl text-gradient-gold">AED {formatAed(amendmentQuotation.total)}</span>
        </div>
      </PageHero>

      <section className="py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Pricing"
              title="Full cost breakdown"
              intro="Every fee involved in amending and transferring a commercial license, listed line by line."
            />
            <div className="mt-8 flex gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-5 text-sm">
              <AlertCircle className="size-5 shrink-0 text-destructive" />
              <p>
                <strong className="font-medium">Note:</strong> {tradeNameNote}
              </p>
            </div>
            <Button asChild variant="gold" size="xl" className="mt-8 w-full">
              <Link to="/contact">Start this transaction</Link>
            </Button>
          </div>
          <div className="lg:col-span-8">
            <QuotationTable />
          </div>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Documentation" title="What you'll need to provide" align="center" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              { icon: Plane, title: "For Visitors", items: documentation.visitors },
              { icon: IdCard, title: "For Residents", items: documentation.residents },
            ].map((group) => (
              <div key={group.title} className="service-card p-8 md:p-10">
                <group.icon className="size-9 text-gold-deep" strokeWidth={1.25} />
                <h3 className="mt-6 text-3xl">{group.title}</h3>
                <ul className="mt-6 space-y-4">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <Check className="mt-1 size-4 shrink-0 text-gold-deep" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Terms & Conditions" title="Clear commitments" />
          </div>
          <ol className="divide-y rounded-lg border bg-card shadow-card lg:col-span-8">
            {terms.map((t, i) => (
              <li key={t} className="flex gap-6 px-6 py-5 md:px-8">
                <span className="font-display text-2xl text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                <p className="pt-1 leading-relaxed">{t}</p>
              </li>
            ))}
            <li className="flex gap-6 px-6 py-5 md:px-8">
              <FileText className="mt-1 size-5 shrink-0 text-gold-deep" />
              <p className="pt-0.5 text-sm text-muted-foreground">
                Based on TAQWEET quotation ref. {amendmentQuotation.reference}. Government fees may change as per
                the issuing authority.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
