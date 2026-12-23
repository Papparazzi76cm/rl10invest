import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";

export function LeadPrivacyConsent({ id, checked, onChange }: { id: string; checked: boolean; onChange: (value: boolean) => void }) {
  const { language } = useLanguage();
  return <div className="flex items-start gap-3 py-2">
    <Checkbox id={id} checked={checked} onCheckedChange={(value) => onChange(value === true)} />
    <Label htmlFor={id} className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
      {language === "es" ? "Acepto el tratamiento de mis datos para gestionar mi solicitud. He leído la " : "I agree to the processing of my data to handle my request. I have read the "}
      <a href="/privacidad" target="_blank" rel="noopener noreferrer" className="underline">{language === "es" ? "política de privacidad" : "privacy policy"}</a>.
    </Label>
  </div>;
}
