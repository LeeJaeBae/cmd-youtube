import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import CTA from "./components/CTA";
import Lectures from "./components/Lectures";
import YouTube from "./components/YouTube";
import ComingSoon from "./components/ComingSoon";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <Hero />
      <CTA />
      <Lectures />
      <YouTube />
      <ComingSoon />
      <Contact />
      <Footer />
    </main>
  );
}