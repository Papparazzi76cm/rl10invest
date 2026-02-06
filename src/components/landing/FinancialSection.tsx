import { Euro, TrendingUp, BarChart3 } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function FinancialSection() {
  return (
    <section id="financiero" className="section-padding bg-sand-gradient overflow-hidden">
      <div className="container-narrow">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Rendimiento financiero
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Cifras reales, demanda constante
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Los números hablan por sí solos. Este negocio ha demostrado su capacidad 
            de generar ingresos consistentes año tras año.
          </p>
        </ScrollReveal>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Stat */}
          <ScrollReveal animation="fade-right" delay={0}>
            <div className="md:col-span-1 bg-card rounded-xl shadow-elevated p-8 text-center card-interactive">
              <div className="w-16 h-16 rounded-full bg-coastal-gradient flex items-center justify-center mx-auto mb-6 animate-pulse-scale">
                <Euro className="w-8 h-8 text-primary-foreground" />
              </div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Facturación anual</p>
              <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">+€100.000</p>
              <p className="text-muted-foreground text-sm">Ingresos demostrables</p>
            </div>
          </ScrollReveal>

          {/* Secondary Stats */}
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
            <ScrollReveal animation="fade-left" delay={150}>
              <div className="bg-card rounded-xl shadow-soft p-6 flex items-center gap-5 card-interactive">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-12">
                  <TrendingUp className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Demanda</p>
                  <p className="font-serif text-xl text-foreground">Alta ocupación</p>
                  <p className="text-muted-foreground text-sm">Temporada extendida</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={300}>
              <div className="bg-card rounded-xl shadow-soft p-6 flex items-center gap-5 card-interactive">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-12">
                  <BarChart3 className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Histórico</p>
                  <p className="font-serif text-xl text-foreground">Datos verificables</p>
                  <p className="text-muted-foreground text-sm">Documentación disponible</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Disclaimer */}
            <ScrollReveal animation="fade-up" delay={450} className="sm:col-span-2">
              <div className="bg-secondary/50 rounded-lg p-5 border-l-4 border-primary">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Nota:</strong> Las cifras presentadas corresponden a rendimiento histórico 
                  verificable. Toda la documentación financiera estará disponible bajo acuerdo de confidencialidad 
                  para inversores cualificados.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}