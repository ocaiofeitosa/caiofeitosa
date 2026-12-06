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
          key={i}
          className="group/item relative w-full bg-[#f8f8f8] hover:bg-white hover:z-20 transition-colors duration-500 flex items-center py-20"
        >
          <div
            className="absolute right-[8%] bottom-[-40%] h-[90%] w-[28%]
             translate-x-[120%] opacity-0
             transition-all duration-700 ease-out
             group-hover/item:translate-x-0 group-hover/item:opacity-100"
            style={{ backgroundColor: project.bgColor }}
          />

          <div
            className="absolute right-0 top-[-25%] h-[135%] w-[30%]
                       translate-x-[120%] opacity-0
                       transition-all duration-700 delay-75 ease-out
                       group-hover/item:translate-x-0 group-hover/item:opacity-100"
            style={{ clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)" }}
          >
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="relative z-10 w-37.5 h-px mr-8 bg-[#d8d8d8]" />
          <div className="relative z-10 flex-1 flex items-center gap-10">
            <span className="font-heading text-base text-[#8f8e8e] opacity-50 group-hover/item:text-black group-hover/item:opacity-100 transition-all duration-500">
              0{i + 1}
            </span>

            <div className="grid gap-5">
              <h2 className="text-[#8f8e8e] group-hover/item:text-black text-5xl font-heading font-bold transition-colors duration-500">
                {project.title}
              </h2>
              <span className="font-heading text-sm text-[#8f8e8e] opacity-50 group-hover/item:text-black group-hover/item:opacity-100 transition-all duration-500">
                {project.tag}
              </span>
            </div>

            <Button
              href="/"
              label="VIEW PROJECT"
              className="flex ml-auto mr-20"
            />
          </div>
        </div>
      ))}
    </section>
  );
}
