import Crafted from "@/components/home/Crafted";
import Hero from "@/components/home/Hero";
import MoreProjects from "@/components/home/MoreProjects";
import RecentsProject from "@/components/home/RecentsProjects";

export default function Home() {
  return (
    <>
      <Hero />
      <Crafted />
      <RecentsProject />
      <MoreProjects />
    </>
  );
}
