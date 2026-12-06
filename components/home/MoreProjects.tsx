import { MoveRightIcon } from "lucide-react";
import Link from "next/link";

export default function MoreProjects() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl flex flex-col justify-center gap-6 sm:gap-8 lg:gap-12 px-5 sm:px-10 lg:px-20 py-10 sm:py-28 lg:py-30">
        <p className="font-heading text-[#717171] text-[11px] font-light tracking-[3px]">
          THERE&apos;S MORE
        </p>
        <Link href={"/projects"}>
          <h2 className="font-heading text-black font-bold text-[25px] md:text-5xl leading-tight flex items-center gap-5 md:gap-10 hover:translate-x-4 transition-transform duration-300">
            view all projects
            <MoveRightIcon
              className="relative z-10 mb-1 w-6 h-6 lg:w-7.5 lg:h-7.5"
              strokeWidth={1}
            />
          </h2>
        </Link>
      </div>
    </section>
  );
}
