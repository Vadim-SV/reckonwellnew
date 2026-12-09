import Image from "next/image";
import { BadgeCheck, Landmark, ShieldCheck } from "lucide-react";
import { credentials } from "@/content/credentials";

const icons = { landmark: Landmark, shield: ShieldCheck, badge: BadgeCheck };

/** Compact row of professional credentials, shown directly beneath the hero. */
export function CredentialsStrip() {
  const items = credentials.filter((c) => c.show);
  return (
    <ul aria-label="Professional credentials" className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((c) => {
        const Icon = c.icon ? icons[c.icon] : null;
        return (
          <li key={c.label} title={c.detail} className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="flex h-10 w-12 shrink-0 sm:w-14 items-center justify-center">
              {c.logo ? (
                <Image src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} className="max-h-10 w-auto object-contain" />
              ) : Icon ? (
                <span className="flex size-10 items-center justify-center rounded-full bg-cream text-navy">
                  <Icon className="size-5" aria-hidden />
                </span>
              ) : null}
            </span>
            <span className="min-w-0 break-words text-sm font-medium leading-snug text-ink">{c.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
