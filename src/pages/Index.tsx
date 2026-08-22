import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building2, MapPin, ArrowRight, Mail, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { AIChatWidget } from "@/components/landing/AIChatWidget";
import heroMalaga from "@/assets/hero-malaga.jpg";
import terraceMain from "@/assets/terrace-main.jpg";
import villaAerial from "@/assets/villa-aerial.png";

const Index = () => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "es" : "en");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md shadow-soft py-4">
        <div className="container-narrow flex items-center justify-between">
          <a href="/" className="font-serif text-xl md:text-2xl">
            <span className="text-foreground">RL10</span>
            <span className="text-primary ml-1">Invest</span>
          </a>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-foreground bg-secondary hover:bg-secondary/80 transition-all duration-200 hover:scale-105"
              aria-label="Switch language"
            >
              <Globe className="w-4 h-4" />
              {language === "en" ? "ES" : "EN"}
            </button>
            <a href="mailto:info@rl10invest.com">
              <Button size="sm" variant="outline">
                <Mail className="w-4 h-4 mr-2" />
                {t.home.contact}
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80" style={{ backgroundImage: `url(${heroMalaga})` }} />
        <div className="absolute inset-0 bg-primary/40" />
        <div className="container-narrow text-center relative z-10">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-6 leading-tight">
            {t.home.headline}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/85 max-w-2xl mx-auto mb-4">
            {t.home.subheadline}
          </p>
          <p className="text-base text-primary-foreground/70 max-w-xl mx-auto">
            {t.home.description}
          </p>
        </div>
      </section>

      {/* Properties */}
      <section className="section-padding bg-card">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
              {t.home.propertiesLabel}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              {t.home.propertiesTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Los Patos Property Card */}
            <Link
              to="/lospatos"
              className="group bg-background rounded-lg shadow-soft overflow-hidden card-interactive"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={terraceMain} alt="Terraza privada Residencial Los Patos" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  Benalmádena, Málaga
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">
                  Residencial Los Patos
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {t.home.losPatosDesc}
                </p>
                <div className="mb-4 flex items-center justify-between rounded-md border border-primary/15 bg-primary/5 px-3 py-2">
                  <span className="font-semibold text-primary">1.800.000 €</span>
                  <span className="text-xs text-muted-foreground">{language === "es" ? "Venta conjunta" : "Portfolio sale"}</span>
                </div>
                <div className="flex items-center text-primary font-medium text-sm group-hover:gap-3 gap-2 transition-all">
                  {t.home.viewDetails}
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Gran Villa Property Card */}
            <Link
              to="/villa-malaga"
              className="group bg-background rounded-lg shadow-soft overflow-hidden card-interactive"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={villaAerial} alt="Vista aérea Gran Villa Málaga" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  Málaga, Costa del Sol
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">
                  Gran Villa Málaga
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {t.home.villaDesc}
                </p>
                <div className="flex items-center text-primary font-medium text-sm group-hover:gap-3 gap-2 transition-all">
                  {t.home.viewDetails}
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Coming Soon Card */}
            <div className="bg-background rounded-lg shadow-soft overflow-hidden opacity-60">
              <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                <Building2 className="w-16 h-16 text-muted-foreground opacity-40" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  Costa del Sol
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">
                  {t.home.comingSoon}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {t.home.comingSoonDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section-padding bg-background">
        <div className="container-narrow max-w-3xl text-center">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            {t.home.aboutLabel}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
            {t.home.aboutTitle}
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            {t.home.aboutText1}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            {t.home.aboutText2}
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="section-padding bg-card">
        <div className="container-narrow text-center max-w-xl">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
            {t.home.contactTitle}
          </h2>
          <p className="text-muted-foreground mb-8">
            {t.home.contactText}
          </p>
          <a href="mailto:info@rl10invest.com">
            <Button size="lg" className="text-lg px-8 py-6">
              <Mail className="w-5 h-5 mr-2" />
              info@rl10invest.com
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-8">
        <div className="container-narrow flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>© {new Date().getFullYear()} RL10 Invest — Explotaciones Pertierra S.L.</p>
          <div className="flex gap-6">
            <Link to="/privacidad" className="hover:text-primary-foreground transition-colors">
              {t.home.privacy}
            </Link>
            <Link to="/aviso-legal" className="hover:text-primary-foreground transition-colors">
              {t.home.legal}
            </Link>
          </div>
        </div>
      </footer>

      {/* AI Chat Widget */}
      <AIChatWidget />
    </div>
  );
};

export default Index;
