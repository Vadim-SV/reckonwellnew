import Image from "next/image";
import { Landmark, ShieldCheck } from "lucide-react";
import { credentials } from "@/content/credentials";

const icons = { landmark: Landmark, shield: ShieldCheck };

/** Compact row of professional credentials, shown directly beneath the hero. */
export function CredentialsStrip() {
  const items = credentials.filter((c) => c.show);
  return (
    <ul aria-label="Professional credentials" className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((c) => {
        const Icon = c.icon ? icons[c.icon] : null;
        return (
          <li key={c.label} title={c.detail} className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-14 shrink-0 items-center justify-center">
              {c.logo ? (
                <Image src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} className="max-h-10 w-auto object-contain" />
              ) : Icon ? (
                <span className="flex size-10 items-center justify-center rounded-full bg-cream text-navy">
                  <Icon className="size-5" aria-hidden />
                </span>
              ) : null}
            </span>
            <span className="min-w-0 text-sm font-medium leading-snug text-ink">{c.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
