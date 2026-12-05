import Image from "next/image";
import CrossX from "../../public/cross.svg";
import Ceasar from "../../public/ceasar-bust.png";
import Button from "../ui/Button";

export default function Hero() {
  const SOCIAL_LINKS = [
    {
      label: "Github",
      href: "https://github.com/ocaiofeitosa",
    },
    {
      label: "Linkedin",
      href: "",
    },
    {
      label: "Behance",
      href: "",
    },
  ];

  const SOCIAL_LINK_CLASS = `
  relative inline-flex flex-col items-center text-base
  transition-[font-weight,opacity] duration-300
  font-heading opacity-70 underline

  before:invisible before:h-0 before:overflow-hidden
  before:font-bold before:content-[attr(data-label)]

  after:absolute after:left-0 after:top-1/2 after:h-0.5 after:w-full
  after:origin-left after:scale-x-0 after:bg-current
  after:transition-transform after:duration-300 after:ease-out

  hover:no-underline hover:font-bold hover:opacity-100 hover:delay-300
  hover:after:scale-x-100
`;

  return (
    <main className="w-full mx-auto bg-[#f8f8f8] grid items-center justify-center py-40 sm:py-40 lg:h-dvh lg:py-10 min-h-dvh">
      <section className="w-full max-w-6xl relative px-5 gap-y-4 sm:gap-y-6 lg:gap-y-0 place-items-center justify-items-center grid grid-cols-1 lg:grid-cols-2 mx-auto">
        <div className="w-70 h-70 sm:w-[320px] sm:h-80 md:w-95 md:h-95 lg:w-112.5 lg:h-112.5 bg-white absolute top-30 lg:top-0 left-0 right-0 bottom-0 mx-auto z-0 rounded-full"></div>
        <div className="gap-5 sm:gap-2 grid z-10 w-full max-w-[420px] md:max-w-[520px] lg:max-w-none">
          <h1 className="font-heading font-bold text-[34px] sm:text-[38px] md:text-[44px] lg:text-[50px] text-black leading-[1.08] sm:leading-snug">
            creative designer & software developer.
          </h1>
          <p className="font-heading text-[#474747] text-[15px] sm:text-[17px] md:text-lg lg:text-xl font-light leading-[1.6] sm:leading-[1.65] lg:leading-loose">
            Hi, i&apos;m Caio Feitosa, a passionate Fullstack Developer & UI/UX
            Designer based in Brasil.
          </p>
          <Button
            href="/works"
            label="SEE MY WORKS"
            className="sm:py-3 md:py-4 lg:py-5 sm:mt-3 md:mt-4 lg:mt-5"
          />
          <ul className="mt-3 sm:mt-4 lg:mt-5 *:font-heading *:text-[13px] sm:*:text-sm md:*:text-base *:text-[#474747] flex items-center">
            {SOCIAL_LINKS.map(({ label, href }, i) => (
              <li key={label} className="flex items-center">
                <a
                  href={href}
                  data-label={label}
                  className={SOCIAL_LINK_CLASS}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
                {i < SOCIAL_LINKS.length - 1 && (
                  <span className="mx-3 sm:mx-4 md:mx-5 text-[#8f8e8e]">/</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative flex items-center justify-center w-67.5 sm:w-75 md:w-90 lg:w-full lg:max-w-112.5">
          <Image
            src={CrossX}
            alt="Ilustração"
            className="w-full h-auto scale-85"
          />
          <Image
            src={Ceasar}
            alt="Ceasar Bust Ilustration"
            className="absolute inset-0 m-auto w-full h-full object-contain scale-110 animate-float"
          />
        </div>
      </section>
      <a
        href="#about"
        aria-label="Rolar para a próxima seção"
        className="hidden md:flex absolute right-6 lg:right-10 bottom-10 flex-col items-center gap-4 text-black transition-transform duration-500 hover:translate-y-3"
      >
        <span className="font-heading text-xs font-bold uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
          Scroll down
        </span>
        <svg
          width="12"
          height="60"
          viewBox="0 0 12 60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
        >
          <path d="M6 0V58M1 53L6 58L11 53" />
        </svg>
      </a>
    </main>
  );
}
