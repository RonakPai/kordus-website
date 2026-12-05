export const metadata = {
  title: "Kordus — Custom AI Models Built for 99%+ Accuracy",
  description:
    "General-purpose AI models struggle on specialized business workflows. Kordus automatically builds dedicated custom AI models tailored to your exact tasks, customers, and rules—delivering 99%+ accuracy in production.",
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
