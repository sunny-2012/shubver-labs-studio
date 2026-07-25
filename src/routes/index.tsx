import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Philosophy } from "@/components/site/Philosophy";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { SectionPlaceholder } from "@/components/site/SectionPlaceholder";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShubVer Labs — Premium websites for growing businesses" },
      {
        name: "description",
        content:
          "ShubVer Labs is a digital studio that understands your business before building your website. Personalized websites for restaurants, gyms, clinics, real estate & more.",
      },
      {
        property: "og:title",
        content: "ShubVer Labs — Premium websites for growing businesses",
      },
      {
        property: "og:description",
        content:
          "ShubVer Labs is a digital studio that understands your business before building your website. Personalized websites for restaurants, gyms, clinics, real estate & more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Philosophy />
      <SectionPlaceholder
        id="work"
        eyebrow="Selected Work"
        title="Websites built around real business goals."
      />
      <Services />
      <About />
      <WhyUs />
      <SectionPlaceholder
        id="contact"
        eyebrow="Contact"
        title="Let's build something your customers remember."
      />
      <footer className="border-t border-white/5 py-10">
        <div className="container-page flex flex-col items-center justify-between gap-3 text-xs text-foreground/40 md:flex-row">
          <span>© {new Date().getFullYear()} ShubVer Labs. All rights reserved.</span>
          <span>Crafted by Shubham Vernela</span>
        </div>
      </footer>
    </main>
  );
}
