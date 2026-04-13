import Hero from "@/components/Hero";
import WorkSection from "@/components/WorkSection";
import GallerySection from "@/components/GallerySection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="h-[0.5px] bg-cream-200" />
      <WorkSection />
      <GallerySection />
      <AboutSection />
      <Footer />
    </main>
  );
}
