import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      to="/"
      aria-label="TAQWEET home"
      className={cn("inline-flex items-center", className)}
    >
      <img
        src="/taqweet-logo.png"
        alt="TAQWEET"
        className={cn(
          "h-6 w-auto md:h-7",
          tone === "light" && "brightness-0 invert"
        )}
        width={774}
        height={105}
      />
    </Link>
  );
}