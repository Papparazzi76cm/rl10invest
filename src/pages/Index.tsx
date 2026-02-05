import { useState } from "react";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { OpportunitySection } from "@/components/landing/OpportunitySection";
import { AssetsSection } from "@/components/landing/AssetsSection";
import { ImageGallerySection } from "@/components/landing/ImageGallerySection";
import { BusinessSection } from "@/components/landing/BusinessSection";
import { FinancialSection } from "@/components/landing/FinancialSection";
import { LocationSection } from "@/components/landing/LocationSection";
import { WhyInvestSection } from "@/components/landing/WhyInvestSection";
import { TrustSection } from "@/components/landing/TrustSection";
import { FinalCTASection } from "@/components/landing/FinalCTASection";
import { Footer } from "@/components/landing/Footer";
import { InvestorFormDialog } from "@/components/landing/InvestorFormDialog";
import { AIChatWidget } from "@/components/landing/AIChatWidget";

const Index = () => {
  const [dossierDialogOpen, setDossierDialogOpen] = useState(false);
  const [contactDialogOpen, setContactDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header onOpenDossier={() => setDossierDialogOpen(true)} />

      {/* Main Content */}
      <main>
        <HeroSection 
          onOpenChat={() => {
            // Trigger chat widget open
            const chatButton = document.querySelector('[aria-label="Abrir asistente de inversión"]') as HTMLButtonElement;
            if (chatButton) chatButton.click();
          }}
          onOpenDossier={() => setDossierDialogOpen(true)}
        />
        <OpportunitySection />
        <AssetsSection />
        <ImageGallerySection />
        <BusinessSection />
        <FinancialSection />
        <LocationSection />
        <WhyInvestSection />
        <TrustSection />
        <FinalCTASection 
          onOpenDossier={() => setDossierDialogOpen(true)}
          onOpenContact={() => setContactDialogOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Dialogs */}
      <InvestorFormDialog 
        open={dossierDialogOpen} 
        onOpenChange={setDossierDialogOpen}
        variant="dossier"
      />
      <InvestorFormDialog 
        open={contactDialogOpen} 
        onOpenChange={setContactDialogOpen}
        variant="contact"
      />

      {/* AI Chat Widget */}
      <AIChatWidget />
    </div>
  );
};

export default Index;