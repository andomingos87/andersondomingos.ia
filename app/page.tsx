import { Suspense } from "react";

import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { VisualProof } from "@/components/landing/VisualProof";
import { Problem } from "@/components/landing/Problem";
import { Solution } from "@/components/landing/Solution";
import { Objections } from "@/components/landing/Objections";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { Reveal } from "@/components/landing/Reveal";
import { SignupDialog } from "@/components/landing/SignupDialog";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Reveal>
          <VisualProof />
        </Reveal>

        <Reveal>
          <Problem />
        </Reveal>

        <Reveal>
          <Solution />
        </Reveal>

        <Reveal>
          <Objections />
        </Reveal>

        <Reveal>
          <FinalCTA />
        </Reveal>
      </main>

      <Footer />

      <Suspense fallback={null}>
        <SignupDialog />
      </Suspense>
    </>
  );
}
