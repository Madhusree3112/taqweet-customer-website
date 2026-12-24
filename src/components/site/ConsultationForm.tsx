
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { serviceLines, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fieldClass = "h-11 bg-card";

export function ConsultationForm({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (name.length < 2 || phone.replace(/\D/g, "").length < 7) {
      setError("Please enter your name and a valid phone number.");
      return;
    }

    setError(null);

    const lines = [
      "Hello TAQWEET, I would like a consultation.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      email && `Email: ${email}`,
      service && `Service: ${service}`,
      message && `Details: ${message}`,
    ].filter(Boolean);

    window.open(
      whatsappLink(lines.join("\n")),
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn("space-y-4", className)}
      noValidate
    >
      <div className={cn("grid gap-4", !compact && "md:grid-cols-2")}>
        <div className="space-y-2">
          <Label htmlFor="cf-name">Full name</Label>
          <Input
            id="cf-name"
            name="name"
            required
            maxLength={100}
            placeholder="Your name"
            className={fieldClass}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cf-phone">Phone / WhatsApp</Label>
          <Input
            id="cf-phone"
            name="phone"
            type="tel"
            required
            maxLength={20}
            placeholder="+971 5X XXX XXXX"
            className={fieldClass}
          />
        </div>

        {!compact && (
          <div className="space-y-2">
            <Label htmlFor="cf-email">Email (optional)</Label>
            <Input
              id="cf-email"
              name="email"
              type="email"
              maxLength={255}
              placeholder="you@company.com"
              className={fieldClass}
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="cf-service">Service needed</Label>
          <select
            id="cf-service"
            name="service"
            defaultValue=""
            className="flex h-11 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceLines.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Amendment and Transfer of Commercial License">
              Amendment & Transfer of Commercial License
            </option>
          </select>
        </div>
      </div>

      {!compact && (
        <div className="space-y-2">
          <Label htmlFor="cf-message">How can we help?</Label>
          <Textarea
            id="cf-message"
            name="message"
            maxLength={1000}
            rows={4}
            placeholder="Tell us about your business or transaction"
            className="bg-card"
          />
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" variant="gold" size="xl" className="w-full">
        <Send /> Request Consultation
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Your request opens in WhatsApp, ready to send to our team.
      </p>
    </form>
  );
}
