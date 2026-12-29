import { About } from "@/components/About";
import { CaseStudies } from "@/components/CaseStudies";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#030A1F] text-white">
      <Navbar />
      <main>
        <Hero />
        <CaseStudies />
        <HowItWorks />
        <About />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
