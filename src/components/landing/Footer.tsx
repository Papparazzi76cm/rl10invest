import { MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container-narrow">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl mb-4">
              Los Patos <span className="text-sea-light">Investment</span>
            </h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Oportunidad de inversión única: negocio vacacional operativo 
              en la Costa del Sol con licencia turística activa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#oportunidad" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">La oportunidad</a></li>
              <li><a href="#activos" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Los activos</a></li>
              <li><a href="#negocio" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Negocio operativo</a></li>
              <li><a href="#ubicacion" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Ubicación</a></li>
              <li><a href="#contacto" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <MapPin className="w-4 h-4" />
                <span>Los Patos, Benalmádena, Málaga</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Mail className="w-4 h-4" />
                <a href="mailto:inversiones@lospatos.es" className="hover:text-primary-foreground transition-colors">
                  inversiones@lospatos.es
                </a>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Phone className="w-4 h-4" />
                <a href="tel:+34600000000" className="hover:text-primary-foreground transition-colors">
                  +34 600 000 000
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>© {currentYear} Los Patos Investment. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground transition-colors">Política de privacidad</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Aviso legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}