import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  Check,
  Globe,
  Handshake,
  Hotel,
  Layers3,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { OwnerAssetFormDialog } from "@/components/landing/OwnerAssetFormDialog";
import heroMalaga from "@/assets/hero-malaga.jpg";
import terraceMain from "@/assets/terrace-main.jpg";
import villaAerial from "@/assets/villa-aerial.png";

const Index = () => {
  const { language, setLanguage } = useLanguage();
  const es = language === "es";
  const [ownerDialogOpen, setOwnerDialogOpen] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = es
      ? "RL10 Invest | Edificios y portfolios de alquiler vacacional"
      : "RL10 Invest | Short-term rental buildings and portfolios";
    return () => {
      document.title = previousTitle;
    };
  }, [es]);

  const copy = es
    ? {
        navServices: "Servicios",
        navAssets: "Qué buscamos",
        navProcess: "Proceso",
        navOperations: "Operaciones",
        contact: "Tengo un activo",
        kicker: "Activos vacacionales en bloque · Costa del Sol",
        headline: "Especialistas en edificios y portfolios de alquiler vacacional.",
        subheadline: "Intermediamos la compraventa y profesionalizamos la gestión de activos turísticos completos: edificios, complejos y lotes de apartamentos.",
        qualifier: "No trabajamos viviendas vacacionales individuales.",
        heroPrimary: "Quiero valorar mi activo",
        heroSecondary: "Conocer cómo trabajamos",
        heroCardTitle: "¿Tu activo encaja?",
        heroCardText: "Nos interesan operaciones con escala real y capacidad de explotación profesional.",
        heroPoints: ["Edificios completos", "Portfolios o lotes de apartamentos", "Complejos / apartahoteles", "Activos operativos o con potencial turístico"],
        trust1: "Comercialización confidencial",
        trust2: "Compradores cualificados",
        trust3: "Gestión profesional",
        trust4: "Análisis de operación",
        introLabel: "Una especialización muy concreta",
        introTitle: "No somos una inmobiliaria generalista.",
        introText: "RL10 Invest trabaja exclusivamente con operaciones en las que el valor está en el conjunto: escala, licencias, explotación, ingresos, estructura operativa y capacidad de atraer capital profesional.",
        assetBuilding: "Edificios completos",
        assetBuildingText: "Inmuebles íntegramente destinados —o susceptibles de destinarse— a alojamiento vacacional o turístico.",
        assetPortfolio: "Portfolios de apartamentos",
        assetPortfolioText: "Lotes de varias unidades comercializados y analizados como una sola operación de inversión.",
        assetComplex: "Complejos y apartahoteles",
        assetComplexText: "Activos con estructura operativa propia, zonas comunes o capacidad de gestión centralizada.",
        servicesLabel: "Dos formas de crear valor",
        servicesTitle: "Venta, gestión o una estrategia combinada.",
        saleTitle: "Intermediación en compraventa",
        saleText: "Preparamos el activo para presentarlo como una operación de inversión, no como una suma de apartamentos. Estructuramos el relato, la documentación y la comercialización para llegar a compradores capaces de entender su valor completo.",
        salePoints: ["Valoración y posicionamiento", "Dossier de inversión profesional", "Comercialización discreta u off-market", "Acceso a inversores y compradores cualificados", "Negociación y acompañamiento hasta cierre"],
        manageTitle: "Gestión y explotación",
        manageText: "Para propietarios que no quieren vender, estudiamos cómo profesionalizar la explotación, mejorar procesos, ingresos y control del activo con una visión integral del conjunto.",
        managePoints: ["Diagnóstico de la explotación actual", "Estrategia comercial y de ocupación", "Optimización operativa", "Control de rendimiento del portfolio", "Gestión centralizada del activo"],
        focusLabel: "Qué buscamos",
        focusTitle: "Activos con escala. No unidades sueltas.",
        yesTitle: "Sí encaja",
        noTitle: "No es nuestro mercado",
        yesItems: ["Un edificio completo de apartamentos turísticos", "Un lote de varias viviendas explotadas conjuntamente", "Un apartahotel o pequeño complejo", "Un inmueble con potencial para explotación vacacional", "Un portfolio que quieras vender o delegar en gestión"],
        noItems: ["Un único apartamento en Airbnb", "Una vivienda vacacional aislada", "La venta residencial tradicional de una vivienda", "Alquiler de temporada de una sola unidad"],
        processLabel: "Nuestro proceso",
        processTitle: "Tratamos cada activo como una operación empresarial.",
        steps: [
          ["01", "Análisis", "Estudiamos el activo, su situación operativa, licencias, ingresos, ubicación y potencial."],
          ["02", "Estrategia", "Definimos si la mejor vía es venta, gestión, reposicionamiento o una combinación."],
          ["03", "Preparación", "Construimos la narrativa, documentación y material que necesita un comprador o socio profesional."],
          ["04", "Mercado", "Activamos nuestra comercialización y filtramos interlocutores con capacidad real."],
          ["05", "Ejecución", "Acompañamos negociación, due diligence, cierre o transición hacia la gestión."],
        ],
        proofLabel: "Experiencia aplicada",
        proofTitle: "Operaciones que explican mejor que cualquier discurso lo que hacemos.",
        patosTag: "Portfolio vacacional operativo",
        patosTitle: "Residencial Los Patos · Benalmádena",
        patosText: "6 áticos, 6 trasteros y 11 plazas de garaje comercializados como una única operación con explotación vacacional activa.",
        patosCta: "Ver operación",
        villaTag: "Activo singular",
        villaTitle: "Gran Villa Málaga",
        villaText: "Ejemplo de cómo presentamos activos de gran formato con una narrativa de inversión y uso profesional.",
        villaCta: "Ver activo",
        ownerLabel: "Para propietarios",
        ownerTitle: "Si tienes un activo de este tipo, queremos conocerlo.",
        ownerText: "Una primera conversación basta para saber si podemos aportar valor. La información se trata de forma confidencial y no necesitas tener tomada una decisión de venta.",
        ownerCta: "Solicitar valoración confidencial",
        ownerAlt: "O escríbenos directamente",
        footerText: "Especialistas en compraventa y gestión de activos de alojamiento vacacional en bloque.",
        privacy: "Política de Privacidad",
        legal: "Aviso Legal",
      }
    : {
        navServices: "Services",
        navAssets: "What we look for",
        navProcess: "Process",
        navOperations: "Transactions",
        contact: "I own an asset",
        kicker: "Multi-unit short-term rental assets · Costa del Sol",
        headline: "Specialists in short-term rental buildings and portfolios.",
        subheadline: "We advise on transactions and professional management of complete hospitality assets: buildings, complexes and multi-unit apartment portfolios.",
        qualifier: "We do not work with individual short-term rental homes.",
        heroPrimary: "Assess my asset",
        heroSecondary: "How we work",
        heroCardTitle: "Does your asset fit?",
        heroCardText: "We focus on transactions with real scale and professional operating potential.",
        heroPoints: ["Complete buildings", "Apartment portfolios or groups", "Complexes / aparthotels", "Operating assets or hospitality conversion opportunities"],
        trust1: "Confidential marketing",
        trust2: "Qualified buyers",
        trust3: "Professional management",
        trust4: "Transaction analysis",
        introLabel: "A very specific specialism",
        introTitle: "We are not a general real estate agency.",
        introText: "RL10 Invest works on transactions where the value lies in the whole: scale, licences, operations, income, operating structure and the ability to attract professional capital.",
        assetBuilding: "Complete buildings",
        assetBuildingText: "Properties fully dedicated —or suitable to be dedicated— to short-term or tourist accommodation.",
        assetPortfolio: "Apartment portfolios",
        assetPortfolioText: "Groups of multiple units marketed and assessed as one investment transaction.",
        assetComplex: "Complexes and aparthotels",
        assetComplexText: "Assets with their own operating structure, common areas or centralised management potential.",
        servicesLabel: "Two ways to create value",
        servicesTitle: "Sale, management or a combined strategy.",
        saleTitle: "Transaction advisory",
        saleText: "We prepare the asset to be presented as an investment operation, not as a sum of apartments. We structure its narrative, documentation and marketing to reach buyers capable of understanding its full value.",
        salePoints: ["Valuation and positioning", "Professional investment dossier", "Discreet or off-market marketing", "Access to qualified investors and buyers", "Negotiation and support through closing"],
        manageTitle: "Management and operation",
        manageText: "For owners who do not want to sell, we assess how to professionalise operations, improve processes, revenue and control with a portfolio-wide perspective.",
        managePoints: ["Current operation diagnostic", "Commercial and occupancy strategy", "Operational optimisation", "Portfolio performance control", "Centralised asset management"],
        focusLabel: "What we look for",
        focusTitle: "Assets with scale. Not single units.",
        yesTitle: "A good fit",
        noTitle: "Not our market",
        yesItems: ["A complete short-term rental apartment building", "A group of units operated together", "An aparthotel or small hospitality complex", "A building with short-term rental potential", "A portfolio you want to sell or delegate for management"],
        noItems: ["A single Airbnb apartment", "An isolated holiday home", "Traditional residential sale of one property", "Seasonal rental of one unit"],
        processLabel: "Our process",
        processTitle: "We treat every asset as a business transaction.",
        steps: [
          ["01", "Analysis", "We review the asset, operations, licences, income, location and potential."],
          ["02", "Strategy", "We decide whether sale, management, repositioning or a combination creates the most value."],
          ["03", "Preparation", "We build the narrative, documentation and materials a professional buyer or partner requires."],
          ["04", "Market", "We activate marketing and filter counterparties with genuine capacity."],
          ["05", "Execution", "We support negotiation, due diligence, closing or transition into management."],
        ],
        proofLabel: "Experience in practice",
        proofTitle: "Transactions explain what we do better than any brochure.",
        patosTag: "Operating short-term rental portfolio",
        patosTitle: "Residencial Los Patos · Benalmádena",
        patosText: "6 penthouses, 6 storage rooms and 11 parking spaces marketed as one transaction with an active short-term rental operation.",
        patosCta: "View transaction",
        villaTag: "Distinctive asset",
        villaTitle: "Gran Villa Málaga",
        villaText: "An example of how we present large-format assets through an investment and professional-use narrative.",
        villaCta: "View asset",
        ownerLabel: "For owners",
        ownerTitle: "If you own this type of asset, we want to hear about it.",
        ownerText: "One initial conversation is enough to understand whether we can create value. Information is treated confidentially and you do not need to have decided to sell.",
        ownerCta: "Request a confidential assessment",
        ownerAlt: "Or email us directly",
        footerText: "Specialists in transactions and management of multi-unit short-term rental accommodation assets.",
        privacy: "Privacy Policy",
        legal: "Legal Notice",
      };

  const assetCards = [
    { icon: Building2, title: copy.assetBuilding, text: copy.assetBuildingText },
    { icon: Layers3, title: copy.assetPortfolio, text: copy.assetPortfolioText },
    { icon: Hotel, title: copy.assetComplex, text: copy.assetComplexText },
  ];

  const trustItems = [
    { icon: ShieldCheck, label: copy.trust1 },
    { icon: BadgeCheck, label: copy.trust2 },
    { icon: BarChart3, label: copy.trust3 },
    { icon: Search, label: copy.trust4 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-card/95 py-4 shadow-soft backdrop-blur-md">
        <div className="container-narrow flex items-center justify-between gap-4">
          <a href="/" className="font-serif text-xl md:text-2xl" aria-label="RL10 Invest">
            <span className="text-foreground">RL10</span>
            <span className="ml-1 text-primary">Invest</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-muted-foreground lg:flex">
            <a href="#servicios" className="transition-colors hover:text-primary">{copy.navServices}</a>
            <a href="#activos" className="transition-colors hover:text-primary">{copy.navAssets}</a>
            <a href="#proceso" className="transition-colors hover:text-primary">{copy.navProcess}</a>
            <a href="#operaciones" className="transition-colors hover:text-primary">{copy.navOperations}</a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setLanguage(es ? "en" : "es")}
              className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-foreground transition-all hover:bg-secondary/80"
              aria-label={es ? "Cambiar a inglés" : "Switch to Spanish"}
            >
              <Globe className="h-4 w-4" /> {es ? "EN" : "ES"}
            </button>
            <Button size="sm" onClick={() => setOwnerDialogOpen(true)}>
              <Building2 className="mr-2 hidden h-4 w-4 sm:block" />
              {copy.contact}
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative flex min-h-[92vh] items-center overflow-hidden pb-20 pt-32">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${heroMalaga})` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/72 to-primary/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/35 via-transparent to-transparent" />

          <div className="container-narrow relative z-10 grid items-center gap-12 lg:grid-cols-[1.3fr_.7fr]">
            <div className="max-w-4xl">
              <span className="mb-6 inline-flex rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground/90 backdrop-blur-sm">
                {copy.kicker}
              </span>
              <h1 className="mb-7 font-serif text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-7xl">
                {copy.headline}
              </h1>
              <p className="mb-5 max-w-3xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
                {copy.subheadline}
              </p>
              <p className="mb-9 flex items-center gap-2 text-base font-semibold text-sea-light">
                <Check className="h-5 w-5" /> {copy.qualifier}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => setOwnerDialogOpen(true)} className="bg-card px-7 py-6 text-base text-foreground hover:bg-card/90">
                  {copy.heroPrimary}<ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <a href="#servicios">
                  <Button size="lg" variant="outline" className="w-full border-primary-foreground/40 bg-primary-foreground/10 px-7 py-6 text-base text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/20 sm:w-auto">
                    {copy.heroSecondary}
                  </Button>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-primary-foreground/20 bg-card/92 p-7 shadow-elevated backdrop-blur-md lg:p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <BriefcaseBusiness className="h-6 w-6 text-primary" />
              </div>
              <h2 className="mb-3 font-serif text-2xl text-foreground">{copy.heroCardTitle}</h2>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{copy.heroCardText}</p>
              <div className="space-y-3">
                {copy.heroPoints.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3.5 w-3.5 text-primary" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-6">
          <div className="container-narrow grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center justify-center gap-3 text-sm font-medium text-foreground sm:justify-start">
                <Icon className="h-5 w-5 text-primary" /> {label}
              </div>
            ))}
          </div>
        </section>

        <section id="activos" className="section-padding bg-background">
          <div className="container-narrow">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="mb-4 block text-sm font-medium uppercase tracking-widest text-primary">{copy.introLabel}</span>
              <h2 className="mb-6 font-serif text-3xl text-foreground md:text-5xl">{copy.introTitle}</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{copy.introText}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {assetCards.map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-3 font-serif text-2xl text-foreground">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="servicios" className="section-padding bg-card">
          <div className="container-narrow">
            <div className="mb-14 max-w-3xl">
              <span className="mb-4 block text-sm font-medium uppercase tracking-widest text-primary">{copy.servicesLabel}</span>
              <h2 className="font-serif text-3xl text-foreground md:text-5xl">{copy.servicesTitle}</h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <article className="rounded-2xl bg-primary p-8 text-primary-foreground shadow-elevated md:p-10">
                <div className="mb-7 flex h-13 w-13 items-center justify-center rounded-full bg-primary-foreground/10 p-3">
                  <Handshake className="h-7 w-7 text-sea-light" />
                </div>
                <h3 className="mb-4 font-serif text-3xl">{copy.saleTitle}</h3>
                <p className="mb-7 leading-relaxed text-primary-foreground/78">{copy.saleText}</p>
                <div className="space-y-3">
                  {copy.salePoints.map((item) => (
                    <div key={item} className="flex gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-sea-light" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-2xl border border-border bg-background p-8 shadow-soft md:p-10">
                <div className="mb-7 flex h-13 w-13 items-center justify-center rounded-full bg-primary/10 p-3">
                  <BarChart3 className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-4 font-serif text-3xl text-foreground">{copy.manageTitle}</h3>
                <p className="mb-7 leading-relaxed text-muted-foreground">{copy.manageText}</p>
                <div className="space-y-3">
                  {copy.managePoints.map((item) => (
                    <div key={item} className="flex gap-3 text-sm text-foreground">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-narrow">
            <div className="mb-12 text-center">
              <span className="mb-4 block text-sm font-medium uppercase tracking-widest text-primary">{copy.focusLabel}</span>
              <h2 className="font-serif text-3xl text-foreground md:text-5xl">{copy.focusTitle}</h2>
            </div>

            <div className="grid overflow-hidden rounded-2xl border border-border shadow-soft md:grid-cols-2">
              <div className="bg-card p-8 md:p-10">
                <h3 className="mb-6 flex items-center gap-3 font-serif text-2xl text-foreground">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10"><Check className="h-5 w-5 text-primary" /></span>
                  {copy.yesTitle}
                </h3>
                <div className="space-y-4">
                  {copy.yesItems.map((item) => (
                    <p key={item} className="flex gap-3 text-muted-foreground"><Check className="mt-1 h-4 w-4 flex-none text-primary" />{item}</p>
                  ))}
                </div>
              </div>
              <div className="bg-secondary/60 p-8 md:p-10">
                <h3 className="mb-6 font-serif text-2xl text-foreground">{copy.noTitle}</h3>
                <div className="space-y-4">
                  {copy.noItems.map((item) => (
                    <p key={item} className="flex gap-3 text-muted-foreground"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-muted-foreground/50" />{item}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="proceso" className="section-padding bg-primary text-primary-foreground">
          <div className="container-narrow">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="mb-4 block text-sm font-medium uppercase tracking-widest text-sea-light">{copy.processLabel}</span>
              <h2 className="font-serif text-3xl md:text-5xl">{copy.processTitle}</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-5">
              {copy.steps.map(([number, title, text]) => (
                <article key={number} className="rounded-xl border border-primary-foreground/12 bg-primary-foreground/5 p-6">
                  <span className="mb-5 block font-serif text-3xl text-sea-light">{number}</span>
                  <h3 className="mb-3 font-serif text-xl">{title}</h3>
                  <p className="text-sm leading-relaxed text-primary-foreground/68">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="operaciones" className="section-padding bg-card">
          <div className="container-narrow">
            <div className="mb-12 max-w-3xl">
              <span className="mb-4 block text-sm font-medium uppercase tracking-widest text-primary">{copy.proofLabel}</span>
              <h2 className="font-serif text-3xl text-foreground md:text-5xl">{copy.proofTitle}</h2>
            </div>

            <div className="grid gap-7 lg:grid-cols-[1.25fr_.75fr]">
              <Link to="/lospatos" className="group overflow-hidden rounded-2xl border border-border bg-background shadow-soft transition-all hover:shadow-elevated">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={terraceMain} alt="Residencial Los Patos" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-7 md:p-8">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-primary">{copy.patosTag}</span>
                  <h3 className="mb-3 font-serif text-3xl text-foreground">{copy.patosTitle}</h3>
                  <p className="mb-5 max-w-2xl leading-relaxed text-muted-foreground">{copy.patosText}</p>
                  <span className="inline-flex items-center gap-2 font-medium text-primary">{copy.patosCta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>

              <Link to="/villa-malaga" className="group overflow-hidden rounded-2xl border border-border bg-background shadow-soft transition-all hover:shadow-elevated">
                <div className="aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-[270px]">
                  <img src={villaAerial} alt="Gran Villa Málaga" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-7">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-primary">{copy.villaTag}</span>
                  <h3 className="mb-3 font-serif text-2xl text-foreground">{copy.villaTitle}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{copy.villaText}</p>
                  <div className="mb-5 flex items-center justify-between rounded-lg border border-primary/15 bg-primary/5 px-4 py-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{es ? "Precio" : "Price"}</span>
                    <strong className="font-serif text-xl text-primary">1.800.000 €</strong>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">{copy.villaCta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden section-padding">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroMalaga})` }} />
          <div className="absolute inset-0 bg-foreground/82" />
          <div className="container-narrow relative z-10 text-center">
            <span className="mb-4 block text-sm font-medium uppercase tracking-widest text-sea-light">{copy.ownerLabel}</span>
            <h2 className="mx-auto mb-6 max-w-4xl font-serif text-3xl text-primary-foreground md:text-5xl">{copy.ownerTitle}</h2>
            <p className="mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-primary-foreground/75">{copy.ownerText}</p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" onClick={() => setOwnerDialogOpen(true)} className="bg-card px-8 py-6 text-base text-foreground hover:bg-card/90">
                {copy.ownerCta}<ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <a href="mailto:info@rl10invest.com" className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                <Mail className="h-4 w-4" /> {copy.ownerAlt}: info@rl10invest.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground py-10 text-primary-foreground">
        <div className="container-narrow grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="mb-3 font-serif text-2xl"><span>RL10</span><span className="ml-1 text-sea-light">Invest</span></div>
            <p className="max-w-xl text-sm leading-relaxed text-primary-foreground/55">{copy.footerText}</p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-primary-foreground/55">
            <a href="mailto:info@rl10invest.com" className="hover:text-primary-foreground">info@rl10invest.com</a>
            <Link to="/privacidad" className="hover:text-primary-foreground">{copy.privacy}</Link>
            <Link to="/aviso-legal" className="hover:text-primary-foreground">{copy.legal}</Link>
          </div>
        </div>
        <div className="container-narrow mt-8 border-t border-primary-foreground/10 pt-6 text-xs text-primary-foreground/35">
          © {new Date().getFullYear()} RL10 Invest
        </div>
      </footer>

      <OwnerAssetFormDialog open={ownerDialogOpen} onOpenChange={setOwnerDialogOpen} />
    </div>
  );
};

export default Index;
