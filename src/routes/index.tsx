import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Philosophy } from "@/components/site/Philosophy";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Portfolio } from "@/components/site/Portfolio";
import { Transparency } from "@/components/site/Transparency";
import { FAQ, FAQS } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { LoadingScreen } from "@/components/site/LoadingScreen";

const SITE_URL = "https://shubver-labs-studio.lovable.app";
const OG_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/209d027d-dded-40fd-80a4-36dd2f4f8beb/id-preview-634ea061--4bd8a161-96ce-41fa-a4c0-a21e5f0e2f06.lovable.app-1784909916886.png";

const DESCRIPTION =
  "ShubVer Labs is a digital studio that understands your business before building your website. Premium websites for restaurants, gyms, clinics, real estate and growing local businesses.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShubVer Labs — Premium Websites for Growing Businesses" },
      { name: "description", content: DESCRIPTION },
      {
        property: "og:title",
        content: "ShubVer Labs — Premium Websites for Growing Businesses",
      },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "ShubVer Labs",
              url: SITE_URL,
              logo: `${SITE_URL}/icon-512.png`,
              image: OG_IMAGE,
              slogan: "We understand businesses before we build websites.",
              description: DESCRIPTION,
              founder: {
                "@type": "Person",
                name: "Shubham Vernela",
                jobTitle: "Founder & Web Developer",
              },
              address: { "@type": "PostalAddress", addressCountry: "IN" },
            },
            {
              "@type": "LocalBusiness",
              "@id": `${SITE_URL}/#localbusiness`,
              name: "ShubVer Labs",
              url: SITE_URL,
              image: OG_IMAGE,
              description: DESCRIPTION,
              priceRange: "₹₹",
              areaServed: "IN",
              address: { "@type": "PostalAddress", addressCountry: "IN" },
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: "ShubVer Labs",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              mainEntity: FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="min-h-dvh bg-background text-foreground">
        <Hero />
        <Philosophy />
        <Transparency />
        <Portfolio />
        <Services />
        <About />
        <WhyUs />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
