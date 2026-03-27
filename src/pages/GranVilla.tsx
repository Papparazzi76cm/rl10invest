import { useState } from "react";
import { VillaHeader } from "@/components/villa/VillaHeader";
import { VillaHeroSection } from "@/components/villa/VillaHeroSection";
import { VillaOpportunitySection } from "@/components/villa/VillaOpportunitySection";
import { VillaAssetsSection } from "@/components/villa/VillaAssetsSection";
import { VillaFeaturesSection } from "@/components/villa/VillaFeaturesSection";
import { VillaLocationSection } from "@/components/villa/VillaLocationSection";
import { VillaWhyInvestSection } from "@/components/villa/VillaWhyInvestSection";
import { VillaTrustSection } from "@/components/villa/VillaTrustSection";
import { VillaCTASection } from "@/components/villa/VillaCTASection";
import { Footer } from "@/components/landing/Footer";
import { InvestorFormDialog } from "@/components/landing/InvestorFormDialog";
import { AIChatWidget } from "@/components/landing/AIChatWidget";

const GranVilla = () => {
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [visitDialogOpen, setVisitDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <VillaHeader onOpenContact={() => setContactDialogOpen(true)} />

      <main>
        <VillaHeroSection
          onOpenChat={() => {
            const chatButton = document.querySelector('[aria-label="Abrir asistente de inversión"]') as HTMLButtonElement;
            if (chatButton) chatButton.click();
          }}
          onOpenContact={() => setContactDialogOpen(true)}
        />
        <VillaOpportunitySection />
        <VillaAssetsSection />
        <VillaFeaturesSection />
        <VillaLocationSection />
        <VillaWhyInvestSection />
        <VillaTrustSection />
        <VillaCTASection
          onOpenContact={() => setContactDialogOpen(true)}
          onOpenVisit={() => setVisitDialogOpen(true)}
        />
      </main>

      <Footer />

      <InvestorFormDialog
        open={contactDialogOpen}
        onOpenChange={setContactDialogOpen}
        variant="contact"
      />

      <InvestorFormDialog
        open={visitDialogOpen}
        onOpenChange={setVisitDialogOpen}
        variant="contact"
      />

      <AIChatWidget />
    </div>
  );
};

export default GranVilla;
