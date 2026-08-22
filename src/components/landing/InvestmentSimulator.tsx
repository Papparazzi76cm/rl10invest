import { useMemo, useState } from "react";
import { ArrowRight, Calculator, CircleHelp, LockKeyhole, SlidersHorizontal, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { INVESTMENT_PRICE, PENTHOUSE_COUNT, calculateInvestmentScenario } from "./investmentMath";

interface InvestmentSimulatorProps {
  onOpenDossier: () => void;
}

interface RangeControlProps {
  label: string;
  value: number;
  minimum: number;
  maximum: number;
  step?: number;
  display: string;
  onChange: (value: number) => void;
}

function RangeControl({ label, value, minimum, maximum, step = 1, display, onChange }: RangeControlProps) {
  return (
    <label className="lp-range-control">
      <span className="lp-range-label"><span>{label}</span><strong>{display}</strong></span>
      <input type="range" min={minimum} max={maximum} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

export function InvestmentSimulator({ onOpenDossier }: InvestmentSimulatorProps) {
  const { language } = useLanguage();
  const es = language === "es";
  const [nightlyRate, setNightlyRate] = useState(120);
  const [occupancy, setOccupancy] = useState(60);
  const [operatingCosts, setOperatingCosts] = useState(35);
  const [parkingIncome, setParkingIncome] = useState(0);
  const [acquisitionCosts, setAcquisitionCosts] = useState(0);
  const [targetYield, setTargetYield] = useState(6);

  const scenario = useMemo(() => calculateInvestmentScenario({ nightlyRate, occupancy, operatingCosts, parkingIncome, acquisitionCosts, targetYield }), [nightlyRate, occupancy, operatingCosts, parkingIncome, acquisitionCosts, targetYield]);
  const currency = new Intl.NumberFormat(es ? "es-ES" : "en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const percent = new Intl.NumberFormat(es ? "es-ES" : "en-IE", { maximumFractionDigits: 2, minimumFractionDigits: 2 });

  const presets = [
    { name: es ? "Prudente" : "Prudent", rate: 105, occupancy: 50, costs: 42 },
    { name: es ? "Equilibrado" : "Balanced", rate: 120, occupancy: 60, costs: 35 },
    { name: es ? "Ambicioso" : "Ambitious", rate: 150, occupancy: 72, costs: 30 },
  ];

  function applyPreset(preset: typeof presets[number]) {
    setNightlyRate(preset.rate);
    setOccupancy(preset.occupancy);
    setOperatingCosts(preset.costs);
  }

  return (
    <section id="simulador" className="lp-section lp-simulator-section">
      <div className="lp-shell">
        <div className="lp-section-heading lp-heading-light">
          <span className="lp-eyebrow"><Calculator size={15} /> {es ? "Simulador del inversor" : "Investor scenario simulator"}</span>
          <h2>{es ? "La decisión es tuya. Los números también." : "Your decision. Your numbers."}</h2>
          <p>{es ? "Ajusta tus propias hipótesis y descubre qué rendimiento necesitaría alcanzar la operación." : "Adjust your own assumptions and see what return this portfolio would need to deliver."}</p>
        </div>

        <div className="lp-simulator-layout">
          <div className="lp-simulator-controls">
            <div className="lp-controls-header"><SlidersHorizontal size={19} /><strong>{es ? "Define tu escenario" : "Build your scenario"}</strong></div>
            <div className="lp-preset-row">
              {presets.map((preset) => (
                <button type="button" key={preset.name} className="lp-preset-chip" onClick={() => applyPreset(preset)}>{preset.name}</button>
              ))}
            </div>
            <RangeControl label={es ? "Tarifa media por noche" : "Average nightly rate"} value={nightlyRate} minimum={60} maximum={300} step={5} display={currency.format(nightlyRate)} onChange={setNightlyRate} />
            <RangeControl label={es ? "Ocupación anual estimada" : "Estimated annual occupancy"} value={occupancy} minimum={20} maximum={95} display={`${occupancy} %`} onChange={setOccupancy} />
            <RangeControl label={es ? "Gastos operativos" : "Operating costs"} value={operatingCosts} minimum={10} maximum={70} display={`${operatingCosts} %`} onChange={setOperatingCosts} />
            <RangeControl label={es ? "Ingresos adicionales anuales" : "Additional annual income"} value={parkingIncome} minimum={0} maximum={30000} step={1000} display={currency.format(parkingIncome)} onChange={setParkingIncome} />
            <RangeControl label={es ? "Gastos de adquisición opcionales" : "Optional acquisition costs"} value={acquisitionCosts} minimum={0} maximum={15} step={0.5} display={`${acquisitionCosts} %`} onChange={setAcquisitionCosts} />
            <RangeControl label={es ? "Tu rentabilidad objetivo" : "Your target return"} value={targetYield} minimum={3} maximum={12} step={0.5} display={`${targetYield} %`} onChange={setTargetYield} />
          </div>

          <div className="lp-simulator-results" aria-live="polite">
            <div className="lp-result-heading"><TrendingUp size={18} /> {es ? "Resultado de tu simulación" : "Your simulated results"}</div>
            <div className="lp-primary-result">
              <span>{es ? "Rentabilidad operativa estimada" : "Estimated operating return"}</span>
              <strong>{percent.format(scenario.yieldOnTotalInvestment)}<small>%</small></strong>
              <span>{es ? "sobre la inversión total seleccionada" : "on the selected total investment"}</span>
            </div>
            <div className="lp-result-lines">
              <div><span>{es ? "Precio del conjunto" : "Portfolio asking price"}</span><strong>{currency.format(INVESTMENT_PRICE)}</strong></div>
              <div><span>{es ? "Facturación anual hipotética" : "Hypothetical annual revenue"}</span><strong>{currency.format(scenario.grossRevenue)}</strong></div>
              <div><span>{es ? "Gastos operativos estimados" : "Estimated operating expenses"}</span><strong>− {currency.format(scenario.operatingExpenses)}</strong></div>
              <div className="lp-result-emphasis"><span>{es ? "Resultado operativo orientativo" : "Indicative operating result"}</span><strong>{currency.format(scenario.operatingResult)}</strong></div>
            </div>

            <div className="lp-target-box">
              <p>{es ? `Para alcanzar un ${targetYield} %, la operación necesitaría generar:` : `To reach ${targetYield}%, the portfolio would need to generate:`}</p>
              <strong>{currency.format(scenario.targetAnnualResult)} <span>{es ? "al año" : "a year"}</span></strong>
              <span>{currency.format(scenario.targetMonthlyPerPenthouse)} {es ? `netos al mes por cada uno de los ${PENTHOUSE_COUNT} áticos` : `net per month for each of the ${PENTHOUSE_COUNT} penthouses`}</span>
            </div>

            <button type="button" className="lp-button lp-button-gold lp-simulator-cta" onClick={onOpenDossier}><LockKeyhole size={17} /> {es ? "Comparar con cifras reales" : "Compare against actual figures"} <ArrowRight size={17} /></button>
          </div>
        </div>

        <p className="lp-simulator-note"><CircleHelp size={17} /> {es ? "Simulación orientativa basada exclusivamente en hipótesis modificables. No representa ingresos históricos, rentabilidad garantizada ni asesoramiento financiero. No incluye financiación ni fiscalidad personal. Los ingresos adicionales dependen de su viabilidad y documentación." : "Illustrative simulation based solely on adjustable assumptions. It does not represent historical income, a guaranteed return or financial advice. Financing and personal taxation are excluded. Additional income depends on feasibility and documentation."}</p>
      </div>
    </section>
  );
}
