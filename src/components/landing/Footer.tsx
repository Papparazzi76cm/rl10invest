import { MapPin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container-narrow">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl mb-4">
              Los Patos <span className="text-sea-light">Investment</span>
            </h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Unique investment opportunity: operational holiday rental business 
              on the Costa del Sol with an active tourist licence.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#oportunidad" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">The opportunity</a></li>
              <li><a href="#activos" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">The assets</a></li>
              <li><a href="#negocio" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Operational business</a></li>
              <li><a href="#ubicacion" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Location</a></li>
              <li><a href="#contacto" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <MapPin className="w-4 h-4" />
                <span>Los Patos, Benalmádena, Málaga</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@rl10invest.com" className="hover:text-primary-foreground transition-colors">
                  info@rl10invest.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>© {currentYear} Los Patos Investment. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Legal Notice</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
