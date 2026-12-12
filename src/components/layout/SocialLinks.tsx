// Íconos de redes sociales del ministerio (solo el logo, con aria-label y title). No renderiza nada si no hay enlaces.
// Consume: lib/content/social-links.ts (site_settings), social-icons.tsx. Usado por: Footer.tsx y /contacto.

import { getSocialLinks } from "@/lib/content/social-links";
import { SocialIcon } from "./social-icons";

const TONES = {
  dark: "border-[#FAF8F5]/15 bg-[#FAF8F5]/8 text-[#FAF8F5] hover:border-[#C88A36]/60 hover:bg-[#C88A36]/25",
  light: "border-[#1B365D]/12 bg-[#F2EFE9] text-[#1B365D] hover:border-[#4A6B5D]/40 hover:bg-[#EEF3F0]",
} as const;

export async function SocialLinks({ tone = "dark", className = "" }: { tone?: keyof typeof TONES; className?: string }) {
  const links = await getSocialLinks();
  if (links.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {links.map((link) => (
        <li key={link.key}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
            className={`flex size-11 items-center justify-center rounded-full border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C88A36] ${TONES[tone]}`}
          >
            <SocialIcon network={link.key} className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
