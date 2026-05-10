import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Occasions } from "@/components/sections/Occasions";
import { Collection } from "@/components/sections/Collection";
import { NRI } from "@/components/sections/NRI";
import { Visit } from "@/components/sections/Visit";
import { Contact } from "@/components/sections/Contact";
import { SilkFlowBackground } from "@/components/three/SilkFlowBackground";

export default function Home() {
  return (
    <>
      <SilkFlowBackground />
      <Nav />
      <main className="relative z-[2]">
        <Hero />
        <Story />
        <Occasions />
        <Collection />
        <NRI />
        <Visit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
