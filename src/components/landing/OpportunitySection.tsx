import { Sparkles, TrendingUp, Clock } from "lucide-react";

export function OpportunitySection() {
  return (
    <section id="oportunidad" className="section-padding bg-sand-gradient">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            La oportunidad
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Una inversión singular en la Costa del Sol
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Este no es un inmueble individual. Es un negocio completo, operativo y rentable, 
            listo para continuar generando ingresos desde el primer día.
          </p>
        </div>

        {/* Key Points */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="text-center p-8 bg-card rounded-lg shadow-soft hover:shadow-medium transition-shadow duration-300">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-serif text-xl text-foreground mb-4">¿Qué se vende?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Un paquete único compuesto por 6 áticos con terraza, 6 trasteros, 
              11 plazas de aparcamiento y un negocio de alquiler turístico en pleno funcionamiento.
            </p>
          </div>

          <div className="text-center p-8 bg-card rounded-lg shadow-soft hover:shadow-medium transition-shadow duration-300">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-serif text-xl text-foreground mb-4">¿Por qué es escaso?</h3>
            <p className="text-muted-foreground leading-relaxed">
              La regulación turística actual dificulta la obtención de nuevas licencias. 
              Este activo cuenta con licencia vigente y operaciones consolidadas.
            </p>
          </div>

          <div className="text-center p-8 bg-card rounded-lg shadow-soft hover:shadow-medium transition-shadow duration-300">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
              <Clock className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-serif text-xl text-foreground mb-4">¿Por qué ahora?</h3>
            <p className="text-muted-foreground leading-relaxed">
              La demanda turística en la Costa del Sol sigue creciendo. 
              Este negocio genera flujo de caja constante sin necesidad de desarrollo ni arranque.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}