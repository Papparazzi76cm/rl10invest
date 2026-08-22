import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Building2,
  CarFront,
  ChevronRight,
  FileLock2,
  Globe2,
  Layers3,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  ShieldCheck,
  Waves,
  Warehouse,
  X,
} from "lucide-react";
import { DossierFormDialog } from "@/components/landing/DossierFormDialog";
import { InvestorFormDialog } from "@/components/landing/InvestorFormDialog";
import { InvestmentJourney } from "@/components/landing/InvestmentJourney";
import { InvestmentSimulator } from "@/components/landing/InvestmentSimulator";
import { INVESTMENT_PRICE, PARKING_COUNT, PENTHOUSE_COUNT, PROPERTY_ASSET_COUNT, STORAGE_COUNT } from "@/components/landing/investmentMath";
import { useLanguage } from "@/contexts/LanguageContext";
import terraceMain from "@/assets/terrace-main.jpg";
import terraceDining from "@/assets/terrace-dining.jpg";
import terraceViews from "@/assets/terrace-views.jpg";
import poolArea from "@/assets/pool-area.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import bedroomMain from "@/assets/bedroom-main.jpg";
import beachBenalmadena from "@/assets/beach-benalmadena.jpg";
import "./LosPatos.css";

const investmentPrice = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(INVESTMENT_PRICE);

const LosPatos = () => {
  const { language, setLanguage } = useLanguage();
  const es = language === "es";
  const [dossierDialogOpen, setDossierDialogOpen] = useState(false);
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = es ? "Los Patos Investment | Operación turística · 1.800.000 €" : "Los Patos Investment | Tourism portfolio · €1,800,000";
    return () => { document.title = previousTitle; };
  }, [es]);

  const navLinks = [
    { href: "#experiencia", label: es ? "Experiencia" : "Experience" },
    { href: "#activos", label: es ? "Activos" : "Assets" },
    { href: "#simulador", label: es ? "Simulador" : "Simulator" },
    { href: "#ubicacion", label: es ? "Ubicación" : "Location" },
  ];

  const assetCards = [
    {
      icon: Building2,
      number: String(PENTHOUSE_COUNT),
      title: es ? "Áticos con terraza" : "Penthouses with terraces",
      text: es ? "Seis viviendas que constituyen el núcleo del conjunto inmobiliario y de su actividad de alojamiento." : "Six homes form the core of the property portfolio and its existing accommodation activity.",
    },
    {
      icon: CarFront,
      number: String(PARKING_COUNT),
      title: es ? "Plazas de garaje" : "Parking spaces",
      text: es ? "Once activos complementarios que aportan funcionalidad y valor patrimonial a la operación." : "Eleven complementary assets contribute operational flexibility and additional property value.",
    },
    {
      icon: Warehouse,
      number: String(STORAGE_COUNT),
      title: es ? "Trasteros" : "Storage rooms",
      text: es ? "Seis espacios de almacenamiento para equipamiento, suministros y organización operativa." : "Six storage spaces for equipment, supplies and day-to-day operational organisation.",
    },
    {
      icon: BadgeCheck,
      number: "01",
      title: es ? "Actividad turística" : "Tourism operation",
      text: es ? "Actividad existente cuya documentación, licencias y condiciones de transmisión deben revisarse." : "An existing operation whose documentation, licences and transfer conditions must be reviewed.",
    },
  ];

  const gallery = [
    { image: terraceMain, label: es ? "Terrazas privadas" : "Private terraces", featured: true },
    { image: terraceDining, label: es ? "Espacios para disfrutar" : "Outdoor living" },
    { image: interiorLiving, label: es ? "Interiores equipados" : "Equipped interiors" },
    { image: bedroomMain, label: es ? "Dormitorios" : "Bedrooms" },
    { image: poolArea, label: es ? "Zonas comunes" : "Shared amenities" },
  ];

  return (
    <div className="lp-investment-page">
      <header className={`lp-header ${scrolled ? "lp-header-scrolled" : ""}`}>
        <div className="lp-header-inner">
          <Link to="/" className="lp-brand" aria-label="RL10 Invest">
            <span>LOS PATOS</span>
            <small>INVESTMENT · RL10</small>
          </Link>

          <nav className="lp-desktop-nav" aria-label={es ? "Navegación principal" : "Main navigation"}>
            {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>

          <div className="lp-header-actions">
            <button type="button" className="lp-language-button" onClick={() => setLanguage(es ? "en" : "es")} aria-label={es ? "Cambiar a inglés" : "Switch to Spanish"}><Globe2 size={16} /> {es ? "EN" : "ES"}</button>
            <button type="button" className="lp-header-dossier" onClick={() => setDossierDialogOpen(true)}>{es ? "Dossier privado" : "Private dossier"}</button>
            <button type="button" className="lp-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={es ? "Abrir menú" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="lp-mobile-nav" aria-label={es ? "Menú móvil" : "Mobile navigation"}>
            {navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ChevronRight size={17} /></a>)}
            <button type="button" onClick={() => { setMenuOpen(false); setDossierDialogOpen(true); }}>{es ? "Solicitar dossier confidencial" : "Request the confidential dossier"}</button>
          </nav>
        )}
      </header>

      <main>
        <section className="lp-hero" style={{ backgroundImage: `url(${terraceViews})` }}>
          <div className="lp-hero-overlay" />
          <div className="lp-shell lp-hero-content">
            <span className="lp-hero-kicker"><LockKeyhole size={15} /> {es ? "Una adquisición. Un negocio completo." : "One acquisition. A complete opportunity."}</span>
            <h1>{es ? "No compras seis apartamentos." : "You are not buying six apartments."}<span>{es ? "Adquieres mucho más." : "You are acquiring much more."}</span></h1>
            <p>{es ? "Una operación inmobiliaria y turística única en Benalmádena: seis áticos, once plazas de garaje, seis trasteros y una actividad existente." : "A single property and tourism portfolio in Benalmádena: six penthouses, eleven parking spaces, six storage rooms and an existing operation."}</p>

            <div className="lp-hero-price"><span>{es ? "Precio de venta del conjunto" : "Complete portfolio asking price"}</span><strong>{investmentPrice}</strong><small>{es ? "Venta exclusivamente conjunta" : "Available exclusively as one portfolio"}</small></div>

            <div className="lp-hero-actions"><a href="#experiencia" className="lp-button lp-button-gold">{es ? "Descubrir la operación" : "Discover the opportunity"} <ArrowRight size={18} /></a><button type="button" className="lp-button lp-button-glass" onClick={() => setDossierDialogOpen(true)}><FileLock2 size={17} /> {es ? "Solicitar dossier" : "Request the dossier"}</button></div>
          </div>
          <a href="#experiencia" className="lp-scroll-prompt" aria-label={es ? "Descubrir la experiencia" : "Discover the experience"}><ArrowDown size={19} /></a>
        </section>

        <div className="lp-asset-ribbon"><div className="lp-shell lp-ribbon-grid"><div><strong>06</strong><span>{es ? "áticos" : "penthouses"}</span></div><div><strong>11</strong><span>{es ? "garajes" : "parking spaces"}</span></div><div><strong>06</strong><span>{es ? "trasteros" : "storage rooms"}</span></div><div><strong>01</strong><span>{es ? "venta conjunta" : "single transaction"}</span></div></div></div>

        <InvestmentJourney onOpenDossier={() => setDossierDialogOpen(true)} />

        <section id="activos" className="lp-section lp-assets-section"><div className="lp-shell"><div className="lp-section-heading"><span className="lp-eyebrow"><Layers3 size={15} /> {es ? "El contenido de la operación" : "Inside the opportunity"}</span><h2>{es ? `${PROPERTY_ASSET_COUNT} activos. Una sola decisión.` : `${PROPERTY_ASSET_COUNT} property assets. One decision.`}</h2><p>{es ? "Cada activo cuenta con su propia referencia catastral. La operación se comercializa exclusivamente como conjunto indivisible." : "Every property asset has its own cadastral reference. The entire portfolio is offered exclusively as a single transaction."}</p></div><div className="lp-asset-card-grid">{assetCards.map((asset) => <article className="lp-asset-card" key={asset.title}><div className="lp-asset-card-top"><asset.icon size={23} /><span>{asset.number}</span></div><h3>{asset.title}</h3><p>{asset.text}</p></article>)}</div><div className="lp-package-note"><ShieldCheck size={19} /><span>{es ? "Venta conjunta por 1.800.000 €. No se admiten compras individuales." : "Complete portfolio offered for €1,800,000. Individual assets are not available for purchase."}</span></div></div></section>

        <section id="galeria" className="lp-section lp-gallery-section"><div className="lp-shell"><div className="lp-section-heading"><span className="lp-eyebrow"><Waves size={15} /> {es ? "Imágenes reales del activo" : "Real photographs of the property"}</span><h2>{es ? "La oportunidad tiene una dirección." : "The opportunity has a real address."}</h2><p>{es ? "Explora fotografías auténticas de los espacios, las terrazas y el residencial." : "Explore authentic photographs of the interiors, terraces and residential complex."}</p></div><div className="lp-gallery-grid">{gallery.map((item) => <figure className={`lp-gallery-item ${item.featured ? "lp-gallery-featured" : ""}`} key={item.label}><img src={item.image} alt={item.label} loading="lazy" /><figcaption>{item.label}</figcaption></figure>)}</div></div></section>

        <InvestmentSimulator onOpenDossier={() => setDossierDialogOpen(true)} />

        <section id="ubicacion" className="lp-section lp-location-section"><div className="lp-shell lp-location-grid"><div className="lp-location-copy"><span className="lp-eyebrow"><MapPin size={15} /> Benalmádena · Costa del Sol</span><h2>{es ? "El Mediterráneo forma parte de la propuesta." : "The Mediterranean is part of the proposition."}</h2><p>{es ? "Residencial Los Patos reúne terrazas, espacios comunes y una ubicación en Benalmádena dentro de una operación inmobiliaria estructurada." : "Residencial Los Patos brings together private terraces, shared amenities and a Benalmádena location within one structured property opportunity."}</p><div className="lp-location-points"><span><CheckIcon /> {es ? "Benalmádena, Málaga" : "Benalmádena, Málaga"}</span><span><CheckIcon /> {es ? "Residencial con zonas comunes" : "Residential complex with shared amenities"}</span><span><CheckIcon /> {es ? "Actividad turística existente" : "Existing tourism operation"}</span></div><button type="button" className="lp-button lp-button-primary" onClick={() => setContactDialogOpen(true)}>{es ? "Hablar sobre la operación" : "Discuss this opportunity"} <ArrowRight size={17} /></button></div><div className="lp-location-image"><img src={beachBenalmadena} alt={es ? "Costa de Benalmádena" : "Benalmádena coastline"} loading="lazy" /><div><MapPin size={16} /> Benalmádena, Málaga</div></div></div></section>

        <section id="contacto" className="lp-final-section"><div className="lp-shell lp-final-inner"><span className="lp-eyebrow lp-final-eyebrow"><FileLock2 size={15} /> {es ? "Información reservada para inversores" : "Information reserved for investors"}</span><h2>{es ? "Una oportunidad como esta no se entiende en un anuncio." : "An opportunity like this cannot be assessed from an advert."}</h2><p>{es ? "Solicita el dossier, revisa la documentación y descubre si esta operación de 1.800.000 € encaja con tu estrategia." : "Request the dossier, review the documentation and discover whether this €1.8 million portfolio fits your strategy."}</p><div className="lp-final-actions"><button type="button" className="lp-button lp-button-gold" onClick={() => setDossierDialogOpen(true)}><LockKeyhole size={17} /> {es ? "Solicitar dossier confidencial" : "Request the confidential dossier"}</button><button type="button" className="lp-button lp-button-glass" onClick={() => setContactDialogOpen(true)}>{es ? "Agendar una conversación" : "Arrange a conversation"}</button></div><span className="lp-final-legal">{es ? "Venta en bloque · Sujeta a revisión documental · Sin comercialización individual" : "Portfolio sale · Subject to documentation review · No individual sales"}</span></div></section>
      </main>

      <footer className="lp-footer"><div className="lp-shell lp-footer-inner"><Link to="/" className="lp-footer-brand">RL10 <span>INVEST</span></Link><a href="mailto:info@rl10invest.com"><Mail size={15} /> info@rl10invest.com</a><div><Link to="/privacidad">{es ? "Privacidad" : "Privacy"}</Link><Link to="/aviso-legal">{es ? "Aviso legal" : "Legal notice"}</Link></div></div></footer>

      <div className="lp-mobile-cta"><div><span>{es ? "Operación conjunta" : "Portfolio price"}</span><strong>{investmentPrice}</strong></div><button type="button" onClick={() => setDossierDialogOpen(true)}>{es ? "Ver dossier" : "View dossier"} <ArrowRight size={16} /></button></div>

      <DossierFormDialog open={dossierDialogOpen} onOpenChange={setDossierDialogOpen} />
      <InvestorFormDialog open={contactDialogOpen} onOpenChange={setContactDialogOpen} variant="contact" />
    </div>
  );
};

function CheckIcon() { return <span className="lp-check-icon"><BadgeCheck size={16} /></span>; }

export default LosPatos;
