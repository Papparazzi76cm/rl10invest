import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Compass,
  Eye,
  FileLock2,
  Hotel,
  KeyRound,
  Landmark,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface VillaInvestmentJourneyProps {
  onOpenDossier: () => void;
}

type InvestorProfile = "wealth" | "hospitality" | "operator" | "explorer";

const profileIcons = {
  wealth: Landmark,
  hospitality: Hotel,
  operator: BriefcaseBusiness,
  explorer: Compass,
};

export function VillaInvestmentJourney({ onOpenDossier }: VillaInvestmentJourneyProps) {
  const { language } = useLanguage();
  const es = language === "es";
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<InvestorProfile | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [style, setStyle] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);

  const profiles: { id: InvestorProfile; title: string; text: string }[] = [
    {
      id: "wealth",
      title: es ? "Invierto en patrimonio singular" : "I invest in distinctive real estate",
      text: es ? "Busco activos difíciles de replicar y con recorrido a largo plazo." : "I look for scarce assets with long-term potential.",
    },
    {
      id: "hospitality",
      title: es ? "Conozco el sector hospitality" : "I know the hospitality sector",
      text: es ? "Me interesan propiedades que admiten más de una lectura de uso." : "I value properties with more than one possible use case.",
    },
    {
      id: "operator",
      title: es ? "Analizo operaciones para invertir o transformar" : "I assess assets to invest or reposition",
      text: es ? "Busco escala, ubicación y flexibilidad para crear valor." : "I look for scale, location and flexibility to create value.",
    },
    {
      id: "explorer",
      title: es ? "Estoy explorando" : "I am exploring",
      text: es ? "No tengo una tesis cerrada, pero este activo me ha llamado la atención." : "I do not have a fixed thesis yet, but this asset caught my attention.",
    },
  ];

  const priorities = es
    ? [
        "Valor patrimonial y escasez",
        "Versatilidad de uso",
        "Ubicación estratégica",
        "Potencial para crear una operación singular",
      ]
    : [
        "Long-term value and scarcity",
        "Flexibility of use",
        "Strategic location",
        "Potential to build a distinctive operation",
      ];

  const styles = es
    ? [
        "Primero quiero entender el activo",
        "Quiero descubrir qué usos permite",
        "Prefiero analizar el encaje estratégico",
        "Estoy comparando oportunidades similares",
      ]
    : [
        "I want to understand the asset first",
        "I want to discover its possible uses",
        "I prefer to assess the strategic fit",
        "I am comparing similar opportunities",
      ];

  const timelines = es
    ? [
        "Si encaja, podría avanzar pronto",
        "Estoy en fase activa de análisis",
        "Estoy comparando alternativas",
        "Quiero informarme sin presión",
      ]
    : [
        "If it fits, I could move quickly",
        "I am actively analysing opportunities",
        "I am comparing alternatives",
        "I want to explore without pressure",
      ];

  const profileNotes: Record<InvestorProfile, string> = es
    ? {
        wealth: "Tu mirada es patrimonial. En este caso, la clave no está solo en la casa: está en la escala del activo, su posición y lo difícil que resulta encontrar algo comparable.",
        hospitality: "Tu experiencia te hará fijarte en algo importante: esta propiedad no obliga a pensar en un único uso. Su verdadero interés aparece cuando empiezas a imaginar distintas formas de explotarla.",
        operator: "Tú buscas margen de decisión. Este activo combina tamaño, accesibilidad y versatilidad suficiente como para plantear más de una estrategia antes de decidir cuál tiene más sentido.",
        explorer: "No necesitas tener una tesis cerrada. A veces una buena oportunidad empieza simplemente cuando un activo reúne suficientes elementos para merecer una segunda mirada.",
      }
    : {
        wealth: "Your perspective is long-term. Here, the story is not only about the house itself, but about scale, location and how difficult it is to find something comparable.",
        hospitality: "Your experience will make one thing stand out: this property does not force a single use case. Its potential becomes clearer when you start imagining different operating models.",
        operator: "You look for optionality. This asset combines scale, access and flexibility, leaving room for more than one strategy before choosing the right one.",
        explorer: "You do not need a fixed thesis. Sometimes an opportunity simply begins when an asset has enough distinctive elements to deserve a second look.",
      };

  const selectedProfile = profiles.find((item) => item.id === profile);
  const progress = ((step + 1) / 5) * 100;

  return (
    <section id="experiencia" className="lp-section lp-journey-section lp-immersive-journey">
      <div className="lp-shell">
        <div className="lp-section-heading">
          <span className="lp-eyebrow"><Sparkles size={15} /> {es ? "Antes de enseñarte el activo completo" : "Before we reveal the full asset"}</span>
          <h2>{es ? "Primero queremos saber cómo lo mirarías tú." : "First, we want to know how you would look at it."}</h2>
          <p>{es ? "La misma propiedad puede significar cosas muy distintas según quién la analice. En cuatro decisiones sabrás qué oportunidad estás buscando realmente." : "The same property can mean very different things depending on who is analysing it. Four quick choices will reveal what kind of opportunity you are really looking for."}</p>
        </div>

        <div className="lp-case-file">
          <div className="lp-case-topline">
            <span><FileLock2 size={16} /> {es ? "Tu lectura del activo" : "Your view of the asset"}</span>
            <span>{es ? `Paso ${Math.min(step + 1, 5)} de 5` : `Step ${Math.min(step + 1, 5)} of 5`}</span>
          </div>
          <div className="lp-progress-track" aria-label={es ? "Progreso de la experiencia" : "Experience progress"}>
            <div className="lp-progress-value" style={{ width: `${progress}%` }} />
          </div>

          {step === 0 && (
            <div className="lp-case-step" key="profile">
              <p className="lp-step-number">01 / 04</p>
              <h3>{es ? "¿Desde qué perspectiva estás mirando esta oportunidad?" : "From which perspective are you looking at this opportunity?"}</h3>
              <div className="lp-choice-grid">
                {profiles.map((item) => {
                  const Icon = profileIcons[item.id];
                  return (
                    <button
                      type="button"
                      className="lp-choice-card"
                      key={item.id}
                      onClick={() => {
                        setProfile(item.id);
                        setStep(1);
                      }}
                    >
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
              <p className="lp-step-number">02 / 04</p>
              <h3>{es ? "¿Qué tendría que hacer especial a este activo para interesarte?" : "What would make this asset genuinely interesting to you?"}</h3>
              <div className="lp-answer-list">
                {priorities.map((item) => (
                  <button type="button" className="lp-answer-button" key={item} onClick={() => { setPriority(item); setStep(2); }}>
                    <span>{item}</span><ArrowRight size={18} />
                  </button>
                ))}
              </div>
              <button type="button" className="lp-back-link" onClick={() => setStep(0)}><ArrowLeft size={16} /> {es ? "Volver" : "Back"}</button>
            </div>
          )}

          {step === 2 && (
            <div className="lp-case-step" key="style">
              <p className="lp-step-number">03 / 04</p>
              <h3>{es ? "¿Qué quieres descubrir antes de hablar de cifras?" : "What do you want to understand before talking numbers?"}</h3>
              <div className="lp-answer-list">
                {styles.map((item) => (
                  <button type="button" className="lp-answer-button" key={item} onClick={() => { setStyle(item); setStep(3); }}>
                    <span>{item}</span><ArrowRight size={18} />
                  </button>
                ))}
              </div>
              <button type="button" className="lp-back-link" onClick={() => setStep(1)}><ArrowLeft size={16} /> {es ? "Volver" : "Back"}</button>
            </div>
          )}

          {step === 3 && (
            <div className="lp-case-step" key="timeline">
              <p className="lp-step-number">04 / 04</p>
              <h3>{es ? "¿En qué momento estás?" : "Where are you in your decision process?"}</h3>
              <div className="lp-answer-list">
                {timelines.map((item) => (
                  <button type="button" className="lp-answer-button" key={item} onClick={() => { setTimeline(item); setStep(4); }}>
                    <span>{item}</span><ArrowRight size={18} />
                  </button>
                ))}
              </div>
              <button type="button" className="lp-back-link" onClick={() => setStep(2)}><ArrowLeft size={16} /> {es ? "Volver" : "Back"}</button>
            </div>
          )}

          {step === 4 && (
            <div className="lp-case-step lp-unlocked lp-profile-unlocked" key="unlocked">
              <div className="lp-unlocked-icon"><KeyRound size={25} /></div>
              <p className="lp-step-number">{es ? "TU PERFIL ESTÁ LISTO" : "YOUR PROFILE IS READY"}</p>
              <h3>{es ? "Ahora sí. Mira el activo con todos sus detalles." : "Now you are ready to see the full asset."}</h3>
              <p className="lp-profile-insight">{profile ? profileNotes[profile] : ""}</p>
              <div className="lp-profile-summary">
                <span><Check size={15} /> {selectedProfile?.title}</span>
                <span><Check size={15} /> {priority}</span>
                <span><Check size={15} /> {style}</span>
                <span><Check size={15} /> {timeline}</span>
              </div>
              <div className="lp-curiosity-note">
                <Eye size={18} />
                <span>{es ? "La propiedad completa, sus características y sus posibles lecturas están al otro lado." : "The full property, its characteristics and possible use cases are waiting on the other side."}</span>
              </div>
              <div className="lp-unlocked-actions">
                <button type="button" className="lp-button lp-button-primary" onClick={onOpenDossier}>
                  {es ? "Descubrir la villa completa" : "Discover the full villa"} <ArrowRight size={17} />
                </button>
              </div>
              <button type="button" className="lp-back-link" onClick={() => setStep(0)}><ArrowLeft size={16} /> {es ? "Cambiar mis respuestas" : "Change my answers"}</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
