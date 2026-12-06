import Image from "next/image";
import Button from "../ui/Button";

interface Projects {
  title: string;
  tag: string;
  thumbnail: string;
  bgColor?: string;
}

export default function RecentsProject() {
  const PROJECTS_PORTFOLIO: Projects[] = [
    {
      title: "booz player",
      tag: "UI / UX",
      thumbnail: "/projects/booz-player.webp",
      bgColor: "#dff0f8",
    },
    {
      title: "movx movie browser",
      tag: "WEB APP",
      thumbnail: "/projects/moviex-browser.webp",
      bgColor: "#31adff",
    },
    {
      title: "salinaka-ecommerce",
      tag: "WEB APP",
      thumbnail: "/projects/moviex-browser.webp",
      bgColor: "#ffda9f",
    },
    {
      title: "identity design",
      tag: "GRAPHIC DESIGN",
      thumbnail: "/projects/moviex-browser.webp",
      bgColor: "#0000ff",
    },
  ];

  return (
    <section className="w-full mx-auto flex flex-col overflow-x-clip">
      {PROJECTS_PORTFOLIO.map((project, i) => (
        <div
          key={project.title}
          className="group/item relative w-full flex flex-col pb-12 bg-white
                     lg:flex-row lg:items-center lg:py-20 lg:pb-20
                     lg:bg-[#f8f8f8] lg:hover:bg-white lg:hover:z-20
                     transition-colors duration-500"
        >
          <div className="relative order-first w-full h-80 sm:h-104 lg:contents">
            <div
              className="absolute left-0 bottom-0 h-[60%] w-[75%]
                         lg:left-auto lg:right-[8%] lg:bottom-[-40%] lg:h-[90%] lg:w-[28%]
                         lg:translate-x-[120%] lg:opacity-0
                         transition-all duration-700 ease-out
                         lg:group-hover/item:translate-x-0 lg:group-hover/item:opacity-100"
              style={{ backgroundColor: project.bgColor }}
            />

            <div
              className="absolute right-0 top-0 h-[82%] w-[92%]
                         lg:top-[-25%] lg:h-[135%] lg:w-[30%]
                         lg:translate-x-[120%] lg:opacity-0
                         transition-all duration-700 delay-75 ease-out
                         lg:group-hover/item:translate-x-0 lg:group-hover/item:opacity-100"
              style={{ clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)" }}
            >
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 92vw, 30vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:flex-1 mt-3">
            <div className="flex items-center gap-4 sm:gap-6 lg:gap-10">
              <div className="w-4 sm:w-12 lg:w-37.5 h-px bg-[#d8d8d8] lg:mr-0" />

              <span className="font-heading text-base text-[#8f8e8e] opacity-50 lg:group-hover/item:text-black lg:group-hover/item:opacity-100 transition-all duration-500">
                0{i + 1}
              </span>

              <div className="grid gap-2 sm:gap-3 lg:gap-5">
                <h2 className="text-[#8f8e8e] lg:group-hover/item:text-black text-3xl sm:text-4xl lg:text-5xl font-heading font-bold transition-colors duration-500">
                  {project.title}
                </h2>
                <span className="font-heading text-xs sm:text-sm text-[#8f8e8e] opacity-50 lg:group-hover/item:text-black lg:group-hover/item:opacity-100 transition-all duration-500">
                  {project.tag}
                </span>
              </div>
            </div>

            <Button
              href="/"
              label="VIEW PROJECT"
              className="flex self-end mr-8 sm:mr-12 lg:self-auto lg:ml-auto lg:mr-20"
            />
          </div>
        </div>
      ))}
    </section>
  );
}
