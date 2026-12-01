"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/nav-links";
import { Menu, X } from "lucide-react";

export default function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        aria-label="Abrir menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="md:hidden"
      >
        <Menu />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu principal"
        className="
          fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none
          bg-black text-white opacity-0
          transition-all transition-discrete duration-300
          open:opacity-100 starting:open:opacity-0
          backdrop:bg-transparent
        "
      >
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-6 top-6 text-3xl"
        >
          <X />
        </button>

        <nav
          className="flex h-full items-center justify-center"
          aria-label="Mobile"
        >
          <ul className="flex flex-col items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className="text-4xl opacity-40 aria-[current=page]:opacity-100"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
