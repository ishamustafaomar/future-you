import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ExampleSimulation } from "@/components/landing/ExampleSimulation";
import { CTASection } from "@/components/landing/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <ExampleSimulation />
      <CTASection />
    </>
  );
}
