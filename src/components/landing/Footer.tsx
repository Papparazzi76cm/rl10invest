import { MapPin, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container-narrow">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl mb-4">
              Los Patos <span className="text-sea-light">Investment</span>
            </h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">{t.footer.tagline}</p>
          </div>

          <div>
            <h4 className="font-medium mb-4">{t.footer.navigation}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#oportunidad" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t.footer.theOpportunity}</a></li>
              <li><a href="#activos" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t.footer.theAssets}</a></li>
              <li><a href="#negocio" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t.footer.operationalBusiness}</a></li>
              <li><a href="#ubicacion" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t.footer.locationLink}</a></li>
              <li><a href="#contacto" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t.footer.contactLink}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">{t.footer.contactTitle}</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <MapPin className="w-4 h-4" />
                <span>Los Patos, Benalmádena, Málaga</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@rl10invest.com" className="hover:text-primary-foreground transition-colors">info@rl10invest.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>© {currentYear} Los Patos Investment. {t.footer.allRights}</p>
          <div className="flex gap-6">
            <a href="/privacidad" className="hover:text-primary-foreground transition-colors">{t.footer.privacy}</a>
            <a href="/aviso-legal" className="hover:text-primary-foreground transition-colors">{t.footer.legal}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
