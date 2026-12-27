"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const seiten = [
  { href: "/leistungen", name: "Leistungen" },
  { href: "/ueber-uns", name: "Über uns" },
  { href: "/kontakt", name: "Kontakt" },
];

export function Navigation() {
  const pfad = usePathname();
  return (
    <nav aria-label="Hauptnavigation">
      <ul className="flex gap-4 sm:gap-8">
        {seiten.map(({ href, name }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pfad === href ? "page" : undefined}
              className="block py-3 decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
