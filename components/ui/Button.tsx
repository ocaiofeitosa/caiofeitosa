import Link from "next/link";
import { MoveRightIcon } from "lucide-react";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  label: string;
  href: string;
}

export default function Button({
  label,
  href,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`
        group relative w-fit font-heading text-sm sm:text-base inline-flex gap-2 tracking-wide items-center py-3 sm:py-4 lg:py-5 -mx-5 px-5 mt-3 sm:mt-4 lg:mt-5 font-bold text-black
        hover:translate-x-2 group-hover/item:translate-x-2 transition-all
        before:content-[''] before:absolute before:left-2 sm:before:left-0 before:top-1/2
        before:h-10 before:w-10 sm:before:h-11 sm:before:w-11 lg:before:h-12 lg:before:w-12 before:-translate-y-1/2 before:rounded-full before:bg-[#e8e8e8]
        before:transition-all before:duration-500 before:ease-out
        hover:before:w-full group-hover/item:before:w-full
        ${className}
      `}
      {...props}
    >
      <span className="relative z-10">{label}</span>
      <MoveRightIcon
        className="relative z-10 mb-1 w-6 h-6 lg:w-7.5 lg:h-7.5"
        strokeWidth={1}
      />
    </Link>
  );
}
