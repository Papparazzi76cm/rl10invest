import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Check,
  Compass,
  Eye,
  FileLock2,
  KeyRound,
  Layers3,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface InvestmentJourneyProps {
  onOpenDossier: () => void;
}

type InvestorProfile = "operator" | "wealth" | "group" | "explorer";

const profileIcons = {
  operator: BriefcaseBusiness,
  wealth: Building2,
  group: Layers3,
  explorer: Compass,
};

export function InvestmentJourney({ onOpenDossier }: InvestmentJourneyProps) {
  const { language } = useLanguage();
  const es = language === "es";
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<InvestorProfile | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [style, setStyle] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);

  const profiles: { id: InvestorProfile; title: string; text: string }[] = [
    {
      id: "operator",
      title: es ? "Conozco el sector turístico" : "I know the hospitality sector",
      text: es ? "Sé reconocer una oportunidad cuando tiene sentido." : "I recognise an opportunity when it makes sense.",
    },
    {
      id: "wealth",
      title: es ? "Invierto en patrimonio" : "I invest in property assets",
      text: es ? "Me interesan las decisiones con fundamento." : "I value decisions supported by solid fundamentals.",
    },
    {
      id: "group",
      title: es ? "Represento a un grupo" : "I represent an investment group",
      text: es ? "Analizo operaciones para otros inversores." : "I assess opportunities on behalf of other investors.",
    },
    {
      id: "explorer",
      title: es ? "Estoy explorando" : "I am exploring",
      text: es ? "Todavía no lo sé, pero algo me ha traído hasta aquí." : "I am not sure yet, but something brought me here.",
    },
  ];

  const priorities = es
    ? ["La tranquilidad de invertir bien", "La capacidad de generar ingresos", "El valor del patrimonio a largo plazo", "Una oportunidad diferente"]
    : ["The reassurance of a sound investment", "The potential to generate income", "Long-term property value", "Something different from the usual"];

  const styles = es
    ? ["Prefiero conocer primero todos los detalles", "Me interesa descubrir su potencial", "Quiero entender qué lo hace especial", "Busco una inversión que encaje conmigo"]
    : ["I prefer to understand every detail first", "I want to discover its potential", "I want to understand what makes it special", "I am looking for an investment that suits me"];

  const timelines = es
    ? ["Si me encaja, podría decidir pronto", "Estoy comparando posibilidades", "Quiero informarme sin presión", "Primero quiero ver de qué se trata"]
    : ["If it fits, I could decide soon", "I am comparing opportunities", "I want to explore without pressure", "First I want to understand what this is"];

  const profileNotes: Record<InvestorProfile, string> = es
    ? {
        operator: "Tu experiencia te ayudará a mirar más allá de las imágenes y descubrir por qué esta propuesta puede resultar interesante.",
        wealth: "Para ti, la clave está en comprender qué hay detrás de la oportunidad y cómo encaja con una visión patrimonial.",
        group: "Hay operaciones que necesitan analizarse con perspectiva. Esta merece una mirada completa antes de sacar conclusiones.",
        explorer: "No hace falta tener todas las respuestas. A veces basta con reconocer que algo merece descubrirse con calma.",
      }
    : {
        operator: "Your experience helps you look beyond the images and understand why this opportunity deserves attention.",
        wealth: "For you, the key is understanding what lies behind the opportunity and how it fits a long-term perspective.",
        group: "Some opportunities need to be assessed in context. This one deserves a complete look before any conclusion.",
        explorer: "You do not need every answer straight away. Sometimes it is enough to recognise that something is worth exploring.",
      };

  const selectedProfile = profiles.find((item) => item.id === profile);
  const progress = ((step + 1) / 5) * 100;

  return (
    <section id="experiencia" className="lp-section lp-journey-section lp-immersive-journey">
      <div className="lp-shell">
        <div className="lp-section-heading">
          <span className="lp-eyebrow"><Sparkles size={15} /> {es ? "Antes de enseñarte nada" : "Before we show you anything"}</span>
          <h2>{es ? "Hablemos de ti." : "Let us start with you."}</h2>
          <p>{es ? "No todas las oportunidades significan lo mismo para todas las personas. Descubre qué estás buscando realmente." : "The same opportunity means different things to different people. Discover what you are really looking for."}</p>
        </div>

        <div className="lp-case-file">
          <div className="lp-case-topline"><span><FileLock2 size={16} /> {es ? "Tu experiencia personal" : "Your personal experience"}</span><span>{es ? `Paso ${Math.min(step + 1, 5)} de 5` : `Step ${Math.min(step + 1, 5)} of 5`}</span></div>
          <div className="lp-progress-track" aria-label={es ? "Progreso de la experiencia" : "Experience progress"}><div className="lp-progress-value" style={{ width: `${progress}%` }} /></div>

          {step === 0 && <div className="lp-case-step" key="profile"><p className="lp-step-number">01 / 04</p><h3>{es ? "¿Qué te ha traído hasta aquí?" : "What brought you here?"}</h3><div className="lp-choice-grid">{profiles.map((item) => { const Icon = profileIcons[item.id]; return <button type="button" className="lp-choice-card" key={item.id} onClick={() => { setProfile(item.id); setStep(1); }}><span className="lp-choice-icon"><Icon size={21} /></span><strong>{item.title}</strong><span>{item.text}</span><ArrowRight className="lp-choice-arrow" size={17} /></button>; })}</div></div>}

          {step === 1 && <div className="lp-case-step" key="priority"><p className="lp-step-number">02 / 04</p><h3>{es ? "¿Qué debería tener una buena inversión?" : "What should a good investment offer?"}</h3><div className="lp-answer-list">{priorities.map((item) => <button type="button" className="lp-answer-button" key={item} onClick={() => { setPriority(item); setStep(2); }}><span>{item}</span><ArrowRight size={18} /></button>)}</div><button type="button" className="lp-back-link" onClick={() => setStep(0)}><ArrowLeft size={16} /> {es ? "Volver" : "Back"}</button></div>}

          {step === 2 && <div className="lp-case-step" key="style"><p className="lp-step-number">03 / 04</p><h3>{es ? "¿Cómo prefieres descubrir una oportunidad?" : "How do you prefer to discover an opportunity?"}</h3><div className="lp-answer-list">{styles.map((item) => <button type="button" className="lp-answer-button" key={item} onClick={() => { setStyle(item); setStep(3); }}><span>{item}</span><ArrowRight size={18} /></button>)}</div><button type="button" className="lp-back-link" onClick={() => setStep(1)}><ArrowLeft size={16} /> {es ? "Volver" : "Back"}</button></div>}

          {step === 3 && <div className="lp-case-step" key="timeline"><p className="lp-step-number">04 / 04</p><h3>{es ? "¿En qué momento te encuentras?" : "Where are you in your journey?"}</h3><div className="lp-answer-list">{timelines.map((item) => <button type="button" className="lp-answer-button" key={item} onClick={() => { setTimeline(item); setStep(4); }}><span>{item}</span><ArrowRight size={18} /></button>)}</div><button type="button" className="lp-back-link" onClick={() => setStep(2)}><ArrowLeft size={16} /> {es ? "Volver" : "Back"}</button></div>}

          {step === 4 && <div className="lp-case-step lp-unlocked lp-profile-unlocked" key="unlocked"><div className="lp-unlocked-icon"><KeyRound size={25} /></div><p className="lp-step-number">{es ? "TU PERFIL ESTÁ LISTO" : "YOUR PROFILE IS READY"}</p><h3>{es ? "Ahora sí. Puedes descubrirlo." : "Now you are ready to discover it."}</h3><p className="lp-profile-insight">{profile ? profileNotes[profile] : ""}</p><div className="lp-profile-summary"><span><Check size={15} /> {selectedProfile?.title}</span><span><Check size={15} /> {priority}</span><span><Check size={15} /> {style}</span><span><Check size={15} /> {timeline}</span></div><div className="lp-curiosity-note"><Eye size={18} /><span>{es ? "La información completa te espera al otro lado." : "The full story is waiting on the other side."}</span></div><div className="lp-unlocked-actions"><button type="button" className="lp-button lp-button-primary" onClick={onOpenDossier}>{es ? "Descubrir el dossier completo" : "Discover the complete dossier"} <ArrowRight size={17} /></button></div><button type="button" className="lp-back-link" onClick={() => setStep(0)}><ArrowLeft size={16} /> {es ? "Cambiar mis respuestas" : "Change my answers"}</button></div>}
        </div>
      </div>
    </section>
  );
}
