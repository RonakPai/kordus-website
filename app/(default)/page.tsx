export const metadata = {
  title: "Kordus — Custom Micro-Models for Document Extraction",
  description:
    "Kordus sits right after your document parser and compiles dedicated custom micro-models for each customer, payer, or document type—getting you to 99%+ schema accuracy without prompt whack-a-mole.",
};

import PageIllustration from "@/components/page-illustration";
import Hero from "@/components/hero-home";
import Workflows from "@/components/workflows";
import Features from "@/components/features";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <Hero />
      <Workflows />
      <Features />
      <Cta />
    </>
  );
}
