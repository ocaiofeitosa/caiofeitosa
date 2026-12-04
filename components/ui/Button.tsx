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
        group relative w-fit font-heading text-base inline-flex gap-2 tracking-wide items-center py-5 -mx-5 px-5 mt-5 font-bold text-black hover:translate-x-2 transition-all
        before:content-[''] before:absolute before:left-0 before:top-1/2
        before:h-12 before:w-12 before:-translate-y-1/2 before:rounded-full before:bg-[#e8e8e8]
        before:transition-all before:duration-500 before:ease-out
        hover:before:w-full hover:before:rounded-full
        ${className}
      `}
      {...props}
    >
      <span className="relative z-10">{label}</span>
      <MoveRightIcon className="relative z-10 mb-1" strokeWidth={1} size={30} />
    </Link>
  );
}
