import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hello TAQWEET, I would like to know more about your services.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with TAQWEET on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-gradient-gold text-ink shadow-gold transition-transform hover:scale-105"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
