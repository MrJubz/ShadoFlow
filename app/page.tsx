import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import SelectedWork from "@/sections/SelectedWork";
import About from "@/sections/About";
import Process from "@/sections/Process";
import Stats from "@/sections/Stats";
import Contact from "@/sections/Contact";

export default function Home() {
    return (
        <>
            <Hero />
            <Services />
            <SelectedWork />
            <About />
            <Process />
            <Stats />
            <Contact />
        </>
    );
}
