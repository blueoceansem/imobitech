import { createFileRoute } from "@tanstack/react-router";

import { Broker, FinalCta, Footer, Platform, Proof, Secretary } from "@/components/landing/sections-bottom";
import { Header, Hero, HiddenCost, HowItWorks } from "@/components/landing/sections-top";

const TITLE = "Imobitech | Pagadoria inteligente das imobiliárias";
const DESCRIPTION =
  "O cliente paga um boleto só, a plataforma divide a comissão na entrada e cada corretor recebe direto na conta. Agende sua demonstração.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <main>
        <Hero />
        <HiddenCost />
        <HowItWorks />
        <Platform />
        <Secretary />
        <Broker />
        <Proof />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
