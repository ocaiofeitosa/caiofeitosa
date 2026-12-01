"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Works", href: "/works" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between px-6 py-4">
      <Link href="/" className="font-heading text-3xl font-bold text-primary">
        LOGO
      </Link>

      <nav aria-label="Principal">
        <ul className="flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive =
              pathname === href || pathname.startsWith(`${href}/`);

            return (
              <li key={href}>
                <Link
                  href={href}
                  data-label={label}
                  aria-current={isActive ? "page" : undefined}
                  className={`
    relative inline-flex flex-col items-center text-base
    transition-[transform,font-weight,opacity] duration-300

    before:invisible before:h-0 before:overflow-hidden
    before:font-bold before:content-[attr(data-label)]

    after:absolute after:left-0 after:top-1/2 after:h-0.5 after:w-full
    after:origin-left after:scale-x-0 after:bg-current
    after:transition-transform after:duration-300 after:ease-out

    hover:font-bold hover:translate-x-2 hover:opacity-100 hover:delay-300
    hover:after:scale-x-100

    ${isActive ? "font-bold opacity-100" : "opacity-60"}
  `}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
