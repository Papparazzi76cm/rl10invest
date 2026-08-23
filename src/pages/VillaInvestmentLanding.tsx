import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  ChevronRight,
  Compass,
  Eye,
  Globe2,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { InvestorFormDialog } from "@/components/landing/InvestorFormDialog";
import { VillaInvestmentJourney } from "@/components/landing/VillaInvestmentJourney";
import { useLanguage } from "@/contexts/LanguageContext";
import villaAerial from "@/assets/villa-aerial.png";
import villaLocation from "@/assets/villa-location.png";
import heroMalaga from "@/assets/hero-malaga.jpg";
import "./LosPatos.css";
import "./InvestmentLanding.css";

const DOSSIER_URL = "https://rl10invest.com/villa-malaga";

const VillaInvestmentLanding = () => {
  const { language, setLanguage } = useLanguage();
  const es = language === "es";
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const openDossier = () => {
    window.location.assign(DOSSIER_URL);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = es
      ? "Un activo singular por descubrir | Villa Málaga"
      : "A distinctive asset to discover | Malaga Villa";
    return () => {
      document.title = previousTitle;
    };
  }, [es]);

  const navLinks = [
    { href: "#experiencia", label: es ? "Tu perfil" : "Your profile" },
    { href: "#pistas", label: es ? "Las pistas" : "The clues" },
    { href: "#ubicacion", label: es ? "El entorno" : "The setting" },
  ];

  const gallery = [
    {
      image: villaAerial,
      label: es ? "Una escala poco habitual" : "A scale you do not see every day",
      featured: true,
    },
    {
      image: villaLocation,
      label: es ? "Privacidad y entorno" : "Privacy and surroundings",
    },
    {
      image: heroMalaga,
      label: es ? "Málaga como parte de la ecuación" : "Malaga as part of the equation",
    },
  ];

  return (
    <div className="lp-investment-page lp-immersive-page">
      <header className={`lp-header ${scrolled ? "lp-header-scrolled" : ""}`}>
        <div className="lp-header-inner">
          <Link to="/" className="lp-brand" aria-label="RL10 Invest">
            <span>VILLA MÁLAGA</span>
            <small>{es ? "UN ACTIVO POR DESCUBRIR" : "AN ASSET TO DISCOVER"}</small>
          </Link>

          <nav className="lp-desktop-nav" aria-label={es ? "Navegación principal" : "Main navigation"}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>

          <div className="lp-header-actions">
            <button
              type="button"
              className="lp-language-button"
              onClick={() => setLanguage(es ? "en" : "es")}
              aria-label={es ? "Cambiar a inglés" : "Switch to Spanish"}
            >
              <Globe2 size={16} /> {es ? "EN" : "ES"}
            </button>
            <a href="#experiencia" className="lp-header-dossier lp-start-link">
              {es ? "Comenzar" : "Start exploring"}
            </a>
            <button
              type="button"
              className="lp-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={es ? "Abrir menú" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="lp-mobile-nav" aria-label={es ? "Menú móvil" : "Mobile navigation"}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}<ChevronRight size={17} />
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                document.querySelector("#experiencia")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {es ? "Descubrir mi perfil" : "Discover my profile"}
            </button>
          </nav>
        )}
      </header>

      <main>
        <section className="lp-hero lp-immersive-hero" style={{ backgroundImage: `url(${villaAerial})` }}>
          <div className="lp-hero-overlay" />
          <div className="lp-shell lp-hero-content">
            <span className="lp-hero-kicker">
              <Sparkles size={15} /> {es ? "Málaga · Un activo con más de una lectura" : "Malaga · An asset with more than one story"}
            </span>
            <h1>
              {es ? "Hay propiedades que se compran." : "Some properties are simply bought."}
              <span>{es ? "Y activos que se reinterpretan." : "Others are reimagined."}</span>
            </h1>
            <p>
              {es
                ? "Has llegado hasta aquí por una villa singular en Málaga. Antes de enseñarte metros, habitaciones o cifras, descubre qué oportunidad estás viendo tú."
                : "A distinctive villa in Malaga brought you here. Before we show you square metres, rooms or figures, discover what kind of opportunity you see in it."}
            </p>
            <div className="lp-immersive-hero-actions">
              <a href="#experiencia" className="lp-button lp-button-gold">
                {es ? "Descubrir qué veo en ella" : "Discover what I see in it"} <ArrowRight size={18} />
              </a>
              <span>{es ? "Sin precio. Sin presión. Primero, contexto." : "No price. No pressure. Context first."}</span>
            </div>
          </div>
          <a href="#experiencia" className="lp-scroll-prompt" aria-label={es ? "Comenzar la experiencia" : "Start the experience"}>
            <ArrowDown size={19} />
          </a>
        </section>

        <section className="lp-story-intro">
          <div className="lp-shell lp-story-intro-grid">
            <div>
              <Building2 size={20} />
              <strong>{es ? "Escala" : "Scale"}</strong>
              <span>{es ? "Más que una vivienda convencional." : "More than a conventional home."}</span>
            </div>
            <div>
              <Compass size={20} />
              <strong>{es ? "Versatilidad" : "Optionality"}</strong>
              <span>{es ? "Una propiedad que admite distintas lecturas." : "A property open to different use cases."}</span>
            </div>
            <div>
              <MapPin size={20} />
              <strong>{es ? "Posición" : "Position"}</strong>
              <span>{es ? "Málaga también forma parte del activo." : "Malaga is part of the asset too."}</span>
            </div>
          </div>
        </section>

        <VillaInvestmentJourney onOpenDossier={openDossier} />

        <section className="lp-cinematic-interlude" style={{ backgroundImage: `url(${villaLocation})` }}>
          <div className="lp-cinematic-shade" />
          <div className="lp-shell lp-cinematic-copy">
            <span>{es ? "Una villa puede ser una casa." : "A villa can simply be a home."}</span>
            <h2>{es ? "La pregunta es si aquí termina la historia." : "The question is whether that is where the story ends."}</h2>
          </div>
        </section>

        <section id="pistas" className="lp-section lp-gallery-section lp-immersive-gallery">
          <div className="lp-shell">
            <div className="lp-section-heading">
              <span className="lp-eyebrow"><Eye size={15} /> {es ? "Solo algunas pistas" : "Just a few clues"}</span>
              <h2>{es ? "Todavía no necesitas conocerlo todo." : "You do not need every detail yet."}</h2>
              <p>
                {es
                  ? "Escala, privacidad, accesibilidad y un entorno capaz de cambiar por completo la lectura de una propiedad. El resto merece descubrirse con contexto."
                  : "Scale, privacy, accessibility and a setting that can completely change how a property is understood. The rest is better discovered in context."}
              </p>
            </div>
            <div className="lp-gallery-grid">
              {gallery.map((item) => (
                <figure className={`lp-gallery-item ${item.featured ? "lp-gallery-featured" : ""}`} key={item.label}>
                  <img src={item.image} alt={item.label} loading="lazy" />
                  <figcaption>{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="ubicacion" className="lp-section lp-location-section lp-immersive-location">
          <div className="lp-shell lp-location-grid">
            <div className="lp-location-copy">
              <span className="lp-eyebrow"><MapPin size={15} /> Málaga · Costa del Sol</span>
              <h2>{es ? "La ubicación no es un dato. Es parte de la estrategia." : "Location is not just a detail. It is part of the strategy."}</h2>
              <p>
                {es
                  ? "Conectividad, turismo, costa y acceso a un mercado inmobiliario internacional. En un activo singular, el entorno puede ser tan importante como la propia propiedad."
                  : "Connectivity, tourism, coastline and access to an international real-estate market. With a distinctive asset, the setting can matter as much as the property itself."}
              </p>
              <a href="#experiencia" className="lp-button lp-button-primary">
                {es ? "Descubrir mi lectura del activo" : "Discover my view of the asset"} <ArrowRight size={17} />
              </a>
            </div>
            <div className="lp-location-image">
              <img src={heroMalaga} alt={es ? "Málaga y Costa del Sol" : "Malaga and the Costa del Sol"} loading="lazy" />
              <div><MapPin size={16} /> Málaga · Costa del Sol</div>
            </div>
          </div>
        </section>

        <section id="contacto" className="lp-final-section lp-immersive-final">
          <div className="lp-shell lp-final-inner">
            <span className="lp-eyebrow lp-final-eyebrow"><Eye size={15} /> {es ? "Cuando quieras ver el cuadro completo" : "When you are ready for the full picture"}</span>
            <h2>{es ? "Ahora sí: la propiedad, los datos y todas sus posibilidades." : "Now: the property, the facts and its full range of possibilities."}</h2>
            <p>
              {es
                ? "La ficha completa te espera al otro lado: dimensiones, características, ubicación y toda la información necesaria para analizar la oportunidad de verdad."
                : "The full property page is waiting on the other side: dimensions, features, location and all the information needed for a proper assessment."}
            </p>
            <div className="lp-final-actions">
              <button type="button" className="lp-button lp-button-gold" onClick={openDossier}>
                {es ? "Ahora sí, ver la villa completa" : "Now, show me the full villa"} <ArrowRight size={17} />
              </button>
              <button type="button" className="lp-button lp-button-glass" onClick={() => setContactDialogOpen(true)}>
                {es ? "Prefiero hablar con alguien" : "I would rather talk to someone"}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-shell lp-footer-inner">
          <Link to="/" className="lp-footer-brand">RL10 <span>INVEST</span></Link>
          <a href="mailto:info@rl10invest.com"><Mail size={15} /> info@rl10invest.com</a>
          <div>
            <Link to="/privacidad">{es ? "Privacidad" : "Privacy"}</Link>
            <Link to="/aviso-legal">{es ? "Aviso legal" : "Legal notice"}</Link>
          </div>
        </div>
      </footer>

      <div className="lp-mobile-cta lp-immersive-mobile-cta">
        <div>
          <span>{es ? "Un activo por descubrir" : "An asset to discover"}</span>
          <strong>{es ? "¿Qué ves tú en él?" : "What do you see in it?"}</strong>
        </div>
        <a href="#experiencia">{es ? "Descubrir" : "Discover"} <ArrowRight size={16} /></a>
      </div>

      <InvestorFormDialog
        open={contactDialogOpen}
        onOpenChange={setContactDialogOpen}
        variant="contact"
      />
    </div>
  );
};

export default VillaInvestmentLanding;
