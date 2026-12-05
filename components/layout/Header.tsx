"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/nav-links";
import MobileMenu from "./MobileMenu";
import Image from "next/image";
import Logomarca from "@/public/logo-cf-espiral.svg";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-5 w-full max-w-360 mx-auto absolute top-0 left-0 right-0">
      <Link href="/" aria-label="Caio Feitosa - página inicial">
        <Image
          alt="Caio Feitosa"
          src={Logomarca}
          width={80}
          height={80}
          priority
        />
      </Link>

      <nav aria-label="Principal" className="hidden md:block">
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
    font-heading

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
      <MobileMenu />
    </header>
  );
}
