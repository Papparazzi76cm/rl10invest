import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Building2, CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { saveInvestorLead } from "@/lib/investor-leads";
import { useLanguage } from "@/contexts/LanguageContext";

interface OwnerAssetFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OwnerAssetFormDialog({ open, onOpenChange }: OwnerAssetFormDialogProps) {
  const { language } = useLanguage();
  const es = language === "es";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);

  const copy = es
    ? {
        title: "Cuéntanos qué activo tienes",
        description: "Analizamos edificios completos, complejos y portfolios de inmuebles dedicados al alquiler vacacional. La primera valoración es confidencial y sin compromiso.",
        firstName: "Nombre",
        lastName: "Apellidos",
        email: "Email",
        phone: "Teléfono",
        assetType: "Tipo de activo",
        units: "Número aproximado de unidades",
        location: "Ubicación",
        objective: "¿Qué necesitas?",
        message: "Información adicional",
        messagePlaceholder: "Cuéntanos brevemente si el activo está operativo, dispone de licencias, nivel de ocupación u otra información que consideres relevante.",
        privacy: "Acepto el tratamiento de mis datos para que RL10 Invest contacte conmigo en relación con este activo. He leído la política de privacidad.",
        privacyError: "Debes aceptar la política de privacidad para enviar la solicitud.",
        submit: "Solicitar valoración confidencial",
        sending: "Enviando...",
        successTitle: "Solicitud recibida",
        successText: "Revisaremos la información del activo y nos pondremos en contacto contigo para valorar el siguiente paso.",
        close: "Cerrar",
        error: "No hemos podido enviar la solicitud. Inténtalo de nuevo.",
        successToast: "Solicitud recibida. Nos pondremos en contacto contigo.",
      }
    : {
        title: "Tell us about your asset",
        description: "We assess complete buildings, hospitality complexes and portfolios dedicated to short-term rentals. The initial assessment is confidential and without obligation.",
        firstName: "First name",
        lastName: "Last name",
        email: "Email",
        phone: "Phone",
        assetType: "Asset type",
        units: "Approximate number of units",
        location: "Location",
        objective: "What do you need?",
        message: "Additional information",
        messagePlaceholder: "Tell us briefly whether the asset is operating, licensed, its occupancy level or any other information you consider relevant.",
        privacy: "I agree to the processing of my data so RL10 Invest can contact me regarding this asset. I have read the privacy policy.",
        privacyError: "You must accept the privacy policy before sending the request.",
        submit: "Request a confidential assessment",
        sending: "Sending...",
        successTitle: "Request received",
        successText: "We will review the asset information and contact you to assess the next step.",
        close: "Close",
        error: "We could not send the request. Please try again.",
        successToast: "Request received. We will contact you shortly.",
      };

  const assetTypes = es
    ? [
        "Edificio completo de apartamentos turísticos",
        "Portfolio / lote de apartamentos turísticos",
        "Complejo o apartahotel",
        "Edificio con potencial de explotación vacacional",
        "Otro activo en bloque",
      ]
    : [
        "Complete short-term rental apartment building",
        "Portfolio / group of short-term rental apartments",
        "Hospitality complex or aparthotel",
        "Building with short-term rental potential",
        "Other multi-unit asset",
      ];

  const objectives = es
    ? ["Venta del activo", "Encontrar comprador / inversor", "Gestión y explotación", "Venta o gestión: quiero estudiar ambas", "Valoración estratégica"]
    : ["Sell the asset", "Find a buyer / investor", "Management and operation", "Sale or management: I want to assess both", "Strategic valuation"];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!acceptPrivacy) {
      toast.error(copy.privacyError);
      return;
    }

    const formData = new FormData(event.currentTarget);
    setIsSubmitting(true);

    try {
      const assetType = (formData.get("assetType") as string) || "No especificado";
      const units = (formData.get("units") as string) || "No especificado";
      const location = (formData.get("location") as string) || "No especificada";
      const objective = (formData.get("objective") as string) || "No especificado";

      const leadData = {
        nombre: formData.get("nombre") as string,
        apellidos: formData.get("apellidos") as string,
        email: formData.get("email") as string,
        telefono: formData.get("telefono") as string,
        perfil_inversor: `Activo: ${assetType} | Unidades: ${units} | Ubicación: ${location} | Objetivo: ${objective}`,
        mensaje: (formData.get("mensaje") as string) || null,
        variant: "owner_asset",
        accept_nda: false,
        accept_privacy: acceptPrivacy,
      };

      await saveInvestorLead(leadData);

      supabase.functions
        .invoke("send-lead-notification", { body: leadData })
        .catch((error) => console.error("Owner lead notification error:", error));

      setIsSubmitted(true);
      toast.success(copy.successToast);
    } catch (error) {
      console.error("Error saving owner lead:", error);
      toast.error(copy.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setAcceptPrivacy(false);
    onOpenChange(false);
  };

  if (isSubmitted) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="py-8 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mb-4 font-serif text-2xl text-foreground">{copy.successTitle}</h3>
            <p className="mb-6 text-muted-foreground">{copy.successText}</p>
            <Button onClick={handleClose}>{copy.close}</Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
            <Building2 className="h-5 w-5 text-primary" />
          </div>
          <DialogTitle className="font-serif text-2xl">{copy.title}</DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="owner-nombre">{copy.firstName} *</Label>
              <Input id="owner-nombre" name="nombre" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="owner-apellidos">{copy.lastName} *</Label>
              <Input id="owner-apellidos" name="apellidos" required />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="owner-email">{copy.email} *</Label>
              <Input id="owner-email" name="email" type="email" required placeholder="nombre@empresa.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="owner-telefono">{copy.phone} *</Label>
              <Input id="owner-telefono" name="telefono" type="tel" required placeholder="+34 600 000 000" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="owner-asset-type">{copy.assetType} *</Label>
              <select
                id="owner-asset-type"
                name="assetType"
                required
                defaultValue=""
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="" disabled>{es ? "Selecciona una opción" : "Select an option"}</option>
                {assetTypes.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="owner-units">{copy.units}</Label>
              <Input id="owner-units" name="units" inputMode="numeric" placeholder={es ? "Ej. 12" : "e.g. 12"} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="owner-location">{copy.location} *</Label>
              <Input id="owner-location" name="location" required placeholder={es ? "Ciudad / provincia" : "City / region"} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="owner-objective">{copy.objective} *</Label>
              <select
                id="owner-objective"
                name="objective"
                required
                defaultValue=""
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="" disabled>{es ? "Selecciona una opción" : "Select an option"}</option>
                {objectives.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="owner-mensaje">{copy.message}</Label>
            <Textarea id="owner-mensaje" name="mensaje" rows={4} placeholder={copy.messagePlaceholder} maxLength={1800} />
          </div>

          <div className="flex items-start gap-3 rounded-lg bg-secondary/50 p-4">
            <Checkbox id="owner-privacy" checked={acceptPrivacy} onCheckedChange={(checked) => setAcceptPrivacy(checked as boolean)} />
            <Label htmlFor="owner-privacy" className="cursor-pointer text-sm font-normal leading-relaxed text-muted-foreground">
              {copy.privacy}
            </Label>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" />{copy.sending}</>
            ) : (
              <><Send className="mr-2 h-4 w-4" />{copy.submit}</>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
