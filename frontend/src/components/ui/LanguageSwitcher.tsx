"use client";

import { Languages } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";

export function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale: Locale = currentLocale === "bn" ? "en" : "bn";

  function handleSwitch() {
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    if (!pathname) {
      router.push(`/${nextLocale}`);
      return;
    }
    const segments = pathname.split("/");
    if (segments[1] === "bn" || segments[1] === "en") {
      segments[1] = nextLocale;
      router.push(segments.join("/") || `/${nextLocale}`);
    } else {
      router.push(`/${nextLocale}${pathname}`);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={currentLocale === "bn" ? "Switch language to English" : "ভাষা বাংলায় পরিবর্তন করুন"}
      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-semibold tracking-wide text-foreground shadow-xs transition-all duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <Languages className="h-4 w-4 text-accent" />
      <span>{currentLocale === "bn" ? "EN" : "বাংলা"}</span>
    </button>
  );
}
