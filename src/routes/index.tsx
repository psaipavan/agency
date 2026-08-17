import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/agency/Navbar";
import { Hero } from "@/components/agency/Hero";
import { Services } from "@/components/agency/Services";
import { Work } from "@/components/agency/Work";
import { Testimonials } from "@/components/agency/Testimonials";
import { About } from "@/components/agency/About";
import { Pricing } from "@/components/agency/Pricing";
import { Contact } from "@/components/agency/Contact";
import { Footer } from "@/components/agency/Footer";
import { Reveal } from "@/components/agency/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Aether AI — Ideas Into Intelligence | AI & Technology Studio",
      },
      {
        name: "description",
        content:
          "AI-first digital and technology studio building AI agents, automation, custom software, SaaS and data platforms that create real business impact.",
      },
      {
        property: "og:title",
        content: "Aether AI — Ideas Into Intelligence | AI & Technology Studio",
      },
      {
        property: "og:description",
        content:
          "AI agents, automation, custom software and SaaS — intelligent systems engineered for real business impact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Aether AI — Ideas Into Intelligence | AI & Technology Studio",
      },
      {
        name: "twitter:description",
        content:
          "AI agents, automation, custom software and SaaS — intelligent systems engineered for real business impact.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Reveal>
          <Services />
        </Reveal>
        <Reveal>
          <Work />
        </Reveal>
        <Reveal>
          <Testimonials />
        </Reveal>
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Pricing />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
