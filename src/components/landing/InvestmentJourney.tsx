import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Check,
  CircleDollarSign,
  FileLock2,
  KeyRound,
  Layers3,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface InvestmentJourneyProps {
  onOpenDossier: () => void;
}

type InvestorProfile = "operator" | "wealth" | "group" | "international";

const icons = {
  operator: BriefcaseBusiness,
  wealth: Building2,
  group: Layers3,
  international: CircleDollarSign,
};

export function InvestmentJourney({ onOpenDossier }: InvestmentJourneyProps) {
  const { language } = useLanguage();
  const es = language === "es";
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<InvestorProfile | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);

  const profiles: { id: InvestorProfile; title: string; text: string }[] = [
    {
      id: "operator",
      title: es ? "Operador turístico" : "Hospitality operator",
      text: es ? "Quiero incorporar alojamientos a mi cartera." : "I want to add accommodation to my portfolio.",
    },
    {
      id: "wealth",
      title: es ? "Inversor patrimonial" : "Property investor",
      text: es ? "Busco activos inmobiliarios con actividad vinculada." : "I am looking for property assets with an existing operation.",
    },
    {
      id: "group",
      title: es ? "Grupo inversor o family office" : "Investment group or family office",
      text: es ? "Analizo oportunidades de adquisición en bloque." : "I assess complete portfolio-acquisition opportunities.",
    },
    {
      id: "international",
      title: es ? "Comprador internacional" : "International buyer",
      text: es ? "Quiero invertir en la Costa del Sol." : "I want to invest on the Costa del Sol.",
    },
  ];

  const priorities = es
    ? ["Ingresos operativos", "Valor patrimonial", "Potencial de optimización", "Diversificación del conjunto"]
    : ["Operating income", "Property value", "Optimisation potential", "Portfolio diversification"];

  const timelines = es
    ? ["Lo antes posible", "En los próximos 3 meses", "Entre 3 y 6 meses", "Estoy explorando"]
    : ["As soon as possible", "Within the next 3 months", "Within 3 to 6 months", "I am exploring"];

  const selectedProfile = profiles.find((item) => item.id === profile);
  const progress = ((step + 1) / 4) * 100;

  function chooseProfile(id: InvestorProfile) {
    setProfile(id);
    setStep(1);
  }

  function choosePriority(value: string) {
    setPriority(value);
    setStep(2);
  }

  function chooseTimeline(value: string) {
    setTimeline(value);
    setStep(3);
  }

  return (
    <section id="experiencia" className="lp-section lp-journey-section">
      <div className="lp-shell">
        <div className="lp-section-heading">
          <span className="lp-eyebrow"><Sparkles size={15} /> {es ? "Tu expediente privado" : "Your private investment file"}</span>
          <h2>{es ? "No todos los inversores ven la misma oportunidad." : "Not every investor sees the same opportunity."}</h2>
          <p>{es ? "Tres decisiones. Un análisis adaptado a tu forma de invertir." : "Three decisions. An analysis tailored to the way you invest."}</p>
        </div>

        <div className="lp-case-file">
          <div className="lp-case-topline">
            <span><FileLock2 size={16} /> {es ? "Expediente LP · 06" : "File LP · 06"}</span>
            <span>{es ? `Paso ${Math.min(step + 1, 4)} de 4` : `Step ${Math.min(step + 1, 4)} of 4`}</span>
          </div>
          <div className="lp-progress-track" aria-label={es ? "Progreso de la experiencia" : "Experience progress"}>
            <div className="lp-progress-value" style={{ width: `${progress}%` }} />
          </div>

          {step === 0 && (
            <div className="lp-case-step" key="profile">
              <p className="lp-step-number">01 / 03</p>
              <h3>{es ? "¿Qué perfil te describe mejor?" : "Which profile describes you best?"}</h3>
              <div className="lp-choice-grid">
                {profiles.map((item) => {
                  const Icon = icons[item.id];
                  return (
                    <button type="button" className="lp-choice-card" key={item.id} onClick={() => chooseProfile(item.id)}>
                      <span className="lp-choice-icon"><Icon size={21} /></span>
                      <strong>{item.title}</strong>
                      <span>{item.text}</span>
                      <ArrowRight className="lp-choice-arrow" size={17} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="lp-case-step" key="priority">
              <p className="lp-step-number">02 / 03</p>
              <h3>{es ? "¿Qué pesa más en tu decisión?" : "What matters most in your decision?"}</h3>
              <div className="lp-answer-list">
                {priorities.map((item) => (
                  <button type="button" className="lp-answer-button" key={item} onClick={() => choosePriority(item)}>
                    <span>{item}</span><ArrowRight size={18} />
                  </button>
                ))}
              </div>
              <button type="button" className="lp-back-link" onClick={() => setStep(0)}><ArrowLeft size={16} /> {es ? "Volver" : "Back"}</button>
            </div>
          )}

          {step === 2 && (
            <div className="lp-case-step" key="timeline">
              <p className="lp-step-number">03 / 03</p>
              <h3>{es ? "¿Cuándo te planteas invertir?" : "When are you planning to invest?"}</h3>
              <div className="lp-answer-list">
                {timelines.map((item) => (
                  <button type="button" className="lp-answer-button" key={item} onClick={() => chooseTimeline(item)}>
                    <span>{item}</span><ArrowRight size={18} />
                  </button>
                ))}
              </div>
              <button type="button" className="lp-back-link" onClick={() => setStep(1)}><ArrowLeft size={16} /> {es ? "Volver" : "Back"}</button>
            </div>
          )}

          {step === 3 && (
            <div className="lp-case-step lp-unlocked" key="unlocked">
              <div className="lp-unlocked-icon"><KeyRound size={25} /></div>
              <p className="lp-step-number">{es ? "EXPEDIENTE DESBLOQUEADO" : "INVESTMENT FILE UNLOCKED"}</p>
              <h3>{es ? "Tu análisis empieza aquí." : "Your analysis starts here."}</h3>
              <div className="lp-profile-summary">
                <span><Check size={15} /> {selectedProfile?.title}</span>
                <span><Check size={15} /> {priority}</span>
                <span><Check size={15} /> {timeline}</span>
              </div>

              <div className="lp-reveal-grid">
                <div><Building2 size={20} /><strong>23</strong><span>{es ? "activos inmobiliarios" : "property assets"}</span></div>
                <div><BadgeCheck size={20} /><strong>6</strong><span>{es ? "áticos con terraza" : "penthouses with terraces"}</span></div>
                <div><ShieldCheck size={20} /><strong>1</strong><span>{es ? "operación conjunta" : "single portfolio transaction"}</span></div>
                <div><LockKeyhole size={20} /><strong>1,8 M€</strong><span>{es ? "precio del conjunto" : "complete asking price"}</span></div>
              </div>

              <div className="lp-unlocked-actions">
                <a className="lp-button lp-button-primary" href="#simulador">{es ? "Calcular mi escenario" : "Calculate my scenario"} <ArrowRight size={17} /></a>
                <button type="button" className="lp-button lp-button-outline" onClick={onOpenDossier}>{es ? "Ver dossier completo" : "View the complete dossier"}</button>
              </div>
              <button type="button" className="lp-back-link" onClick={() => setStep(0)}><ArrowLeft size={16} /> {es ? "Cambiar mis respuestas" : "Change my answers"}</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
