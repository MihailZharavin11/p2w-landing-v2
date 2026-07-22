import { Hero } from "@/components/home/Hero";
import { ProblemShift } from "@/components/home/ProblemShift";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Engines } from "@/components/home/Engines";
import { Service } from "@/components/home/Service";
import { Proof } from "@/components/home/Proof";
import { Trust } from "@/components/home/Trust";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemShift />
      <HowItWorks />
      <Engines />
      <Service />
      <Proof />
      <Trust />
      <FinalCta />
    </>
  );
}
