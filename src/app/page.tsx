import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import WorkSection from "@/components/WorkSection";
import FieldNotes from "@/components/FieldNotes";
import Sketchbook from "@/components/Sketchbook";
import Story from "@/components/Story";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <WorkSection />
        <FieldNotes />
        <Sketchbook />
        <Story />
      </main>
      <Contact />
    </>
  );
}
