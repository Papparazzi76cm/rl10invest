import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowDown, ArrowRight, ChevronRight, Compass, Eye, Globe2, Mail, MapPin, Menu, Sparkles, Waves, X } from "lucide-react";
import { InvestorFormDialog } from "@/components/landing/InvestorFormDialog";
import { InvestmentJourney } from "@/components/landing/InvestmentJourney";
import { useLanguage } from "@/contexts/LanguageContext";
import terraceMain from "@/assets/terrace-main.jpg";
import terraceDining from "@/assets/terrace-dining.jpg";
import terraceViews from "@/assets/terrace-views.jpg";
import poolArea from "@/assets/pool-area.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import bedroomMain from "@/assets/bedroom-main.jpg";
import beachBenalmadena from "@/assets/beach-benalmadena.jpg";
import "./LosPatos.css";
import "./InvestmentLanding.css";

const InvestmentLanding = () => {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const es = language === "es";
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const openDossier = () => navigate("/lospatos");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = es ? "Una oportunidad por descubrir | Costa del Sol" : "An opportunity waiting to be discovered | Costa del Sol";
    return () => { document.title = previousTitle; };
  }, [es]);

  const navLinks = [
    { href: "#experiencia", label: es ? "Tu experiencia" : "Your experience" },
    { href: "#sensaciones", label: es ? "Los espacios" : "The spaces" },
    { href: "#ubicacion", label: es ? "El lugar" : "The location" },
  ];

  const gallery = [
    { image: terraceMain, label: es ? "Aire libre" : "Open-air living", featured: true },
    { image: terraceDining, label: es ? "Momentos que se quedan" : "Moments that stay with you" },
    { image: interiorLiving, label: es ? "Espacios con carácter" : "Spaces with character" },
    { image: bedroomMain, label: es ? "Descanso" : "A place to unwind" },
    { image: poolArea, label: es ? "Tiempo para disfrutar" : "Time to enjoy" },
  ];

  return (
    <div className="lp-investment-page lp-immersive-page">
      <header className={`lp-header ${scrolled ? "lp-header-scrolled" : ""}`}>
        <div className="lp-header-inner">
          <Link to="/" className="lp-brand" aria-label="RL10 Invest"><span>LOS PATOS</span><small>{es ? "UNA HISTORIA POR DESCUBRIR" : "A STORY WAITING TO BE DISCOVERED"}</small></Link>
          <nav className="lp-desktop-nav" aria-label={es ? "Navegación principal" : "Main navigation"}>{navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
          <div className="lp-header-actions"><button type="button" className="lp-language-button" onClick={() => setLanguage(es ? "en" : "es")} aria-label={es ? "Cambiar a inglés" : "Switch to Spanish"}><Globe2 size={16} /> {es ? "EN" : "ES"}</button><a href="#experiencia" className="lp-header-dossier lp-start-link">{es ? "Comenzar" : "Start exploring"}</a><button type="button" className="lp-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={es ? "Abrir menú" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button></div>
        </div>
        {menuOpen && <nav className="lp-mobile-nav" aria-label={es ? "Menú móvil" : "Mobile navigation"}>{navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ChevronRight size={17} /></a>)}<button type="button" onClick={() => { setMenuOpen(false); document.querySelector("#experiencia")?.scrollIntoView({ behavior: "smooth" }); }}>{es ? "Descubrir mi perfil" : "Discover my profile"}</button></nav>}
      </header>

      <main>
        <section className="lp-hero lp-immersive-hero" style={{ backgroundImage: `url(${terraceViews})` }}><div className="lp-hero-overlay" /><div className="lp-shell lp-hero-content"><span className="lp-hero-kicker"><Sparkles size={15} /> {es ? "Costa del Sol · Una oportunidad por descubrir" : "Costa del Sol · An opportunity waiting to be discovered"}</span><h1>{es ? "Hay lugares que te atrapan." : "Some places stay with you."}<span>{es ? "Y decisiones que empiezan así." : "Some decisions begin that way."}</span></h1><p>{es ? "Has llegado hasta aquí por unos áticos junto al Mediterráneo. Ahora descubre si lo que hay detrás encaja contigo." : "Penthouses by the Mediterranean brought you here. Now discover whether the opportunity behind them feels right for you."}</p><div className="lp-immersive-hero-actions"><a href="#experiencia" className="lp-button lp-button-gold">{es ? "Descubrir si encaja conmigo" : "Discover whether it fits me"} <ArrowRight size={18} /></a><span>{es ? "Sin compromiso. Sin prisa." : "No pressure. Take your time."}</span></div></div><a href="#experiencia" className="lp-scroll-prompt" aria-label={es ? "Comenzar la experiencia" : "Start the experience"}><ArrowDown size={19} /></a></section>

        <section className="lp-story-intro"><div className="lp-shell lp-story-intro-grid"><div><Compass size={20} /><strong>{es ? "Observa" : "Notice"}</strong><span>{es ? "Un lugar que merece atención." : "A place worth your attention."}</span></div><div><Eye size={20} /><strong>{es ? "Descubre" : "Discover"}</strong><span>{es ? "Qué estás buscando realmente." : "What you are really looking for."}</span></div><div><Sparkles size={20} /><strong>{es ? "Decide" : "Decide"}</strong><span>{es ? "Cuándo quieres conocer más." : "When you want to know more."}</span></div></div></section>

        <InvestmentJourney onOpenDossier={openDossier} />

        <section className="lp-cinematic-interlude" style={{ backgroundImage: `url(${terraceMain})` }}><div className="lp-cinematic-shade" /><div className="lp-shell lp-cinematic-copy"><span>{es ? "Hay cosas que se explican con números." : "Some things are explained with numbers."}</span><h2>{es ? "Y otras que empiezan con una sensación." : "Others begin with a feeling."}</h2></div></section>

        <section id="sensaciones" className="lp-section lp-gallery-section lp-immersive-gallery"><div className="lp-shell"><div className="lp-section-heading"><span className="lp-eyebrow"><Waves size={15} /> {es ? "Solo una pequeña pista" : "Just a small glimpse"}</span><h2>{es ? "No hace falta enseñarlo todo todavía." : "There is no need to reveal everything yet."}</h2><p>{es ? "Luz mediterránea, terrazas para detener el tiempo y espacios que invitan a imaginar posibilidades." : "Mediterranean light, terraces where time slows down and spaces that let you imagine the possibilities."}</p></div><div className="lp-gallery-grid">{gallery.map((item) => <figure className={`lp-gallery-item ${item.featured ? "lp-gallery-featured" : ""}`} key={item.label}><img src={item.image} alt={item.label} loading="lazy" /><figcaption>{item.label}</figcaption></figure>)}</div></div></section>

        <section id="ubicacion" className="lp-section lp-location-section lp-immersive-location"><div className="lp-shell lp-location-grid"><div className="lp-location-copy"><span className="lp-eyebrow"><MapPin size={15} /> Costa del Sol</span><h2>{es ? "El lugar también forma parte de la historia." : "The location is part of the story too."}</h2><p>{es ? "El Mediterráneo, la luz y una forma de disfrutar el tiempo. Algunas oportunidades empiezan a entenderse antes incluso de conocer todos sus detalles." : "The Mediterranean, the light and a different way to enjoy time. Some opportunities begin to make sense before you even know the details."}</p><a href="#experiencia" className="lp-button lp-button-primary">{es ? "Descubrir mi perfil" : "Discover my profile"} <ArrowRight size={17} /></a></div><div className="lp-location-image"><img src={beachBenalmadena} alt={es ? "Costa mediterránea" : "Mediterranean coastline"} loading="lazy" /><div><MapPin size={16} /> Costa del Sol</div></div></div></section>

        <section id="contacto" className="lp-final-section lp-immersive-final"><div className="lp-shell lp-final-inner"><span className="lp-eyebrow lp-final-eyebrow"><Eye size={15} /> {es ? "Cuando tú decidas" : "Whenever you are ready"}</span><h2>{es ? "Si has llegado hasta aquí, quizá quieras saber más." : "If you have made it this far, you might want to know more."}</h2><p>{es ? "El dossier completo cuenta la historia que todavía no te hemos contado: el proyecto, sus activos, sus características y toda la información de la oportunidad." : "The full dossier tells the story we have not shared yet: the project, its assets, its characteristics and every detail of the opportunity."}</p><div className="lp-final-actions"><button type="button" className="lp-button lp-button-gold" onClick={openDossier}>{es ? "Ahora sí, ver el dossier" : "Now, show me the full dossier"} <ArrowRight size={17} /></button><button type="button" className="lp-button lp-button-glass" onClick={() => setContactDialogOpen(true)}>{es ? "Prefiero hablar con alguien" : "I would rather talk to someone"}</button></div></div></section>
      </main>

      <footer className="lp-footer"><div className="lp-shell lp-footer-inner"><Link to="/" className="lp-footer-brand">RL10 <span>INVEST</span></Link><a href="mailto:info@rl10invest.com"><Mail size={15} /> info@rl10invest.com</a><div><Link to="/privacidad">{es ? "Privacidad" : "Privacy"}</Link><Link to="/aviso-legal">{es ? "Aviso legal" : "Legal notice"}</Link></div></div></footer>

      <div className="lp-mobile-cta lp-immersive-mobile-cta"><div><span>{es ? "Una oportunidad por descubrir" : "An opportunity to discover"}</span><strong>{es ? "¿Encaja contigo?" : "Is it right for you?"}</strong></div><a href="#experiencia">{es ? "Descubrir" : "Discover"} <ArrowRight size={16} /></a></div>

      <InvestorFormDialog open={contactDialogOpen} onOpenChange={setContactDialogOpen} variant="contact" />
    </div>
  );
};

export default InvestmentLanding;
