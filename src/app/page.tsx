import { ScrollProvider } from "@/components/providers/ScrollProvider";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Expertise } from "@/components/sections/Expertise";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Loader } from "@/components/sections/Loader";
import { Mvp } from "@/components/sections/Mvp";
import { Projects } from "@/components/sections/Projects";

export default function Home() {
  return (
    <ScrollProvider>
      <Loader />
      <main>
        <Intro />
        <Hero />
        <About />
        <Expertise />
        <Mvp />
        <Projects />
        <Contact />
      </main>
    </ScrollProvider>
  );
}
