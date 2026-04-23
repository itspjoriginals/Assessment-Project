import Hero from "./components/Hero";
import BeforeAfter from "./components/BeforeAfter";
import Benefits from "./components/Benefits";
import Procedure from "./components/Procedure";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import LeadForm from "./components/LeadForm";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <BeforeAfter />
      <Benefits />
      <Procedure />
      <Pricing />
      <Testimonials />
      <LeadForm />
    </main>
  );
}