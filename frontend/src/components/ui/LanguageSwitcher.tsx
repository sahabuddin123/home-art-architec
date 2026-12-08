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
      className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-xl border border-border bg-card px-2.5 text-xs font-semibold text-foreground shadow-2xs transition-all duration-150 hover:border-primary hover:text-primary active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-10 sm:gap-1.5 sm:px-3"
    >
      <Languages className="size-3.5 text-primary sm:size-4" />
      <span>{currentLocale === "bn" ? "EN" : "বাংলা"}</span>
    </button>
  );
}
