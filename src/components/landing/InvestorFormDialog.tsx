import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { FileText, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { saveInvestorLead } from "@/lib/investor-leads";
import { LeadPrivacyConsent } from "./LeadPrivacyConsent";
import { useLanguage } from "@/contexts/LanguageContext";

interface InvestorFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  variant: "dossier" | "contact";
}

export function InvestorFormDialog({ open, onOpenChange, variant }: InvestorFormDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [acceptNda, setAcceptNda] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const { t, language } = useLanguage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!acceptNda) {
      toast.error(t.form.ndaError);
      return;
    }
    if (!acceptPrivacy) {
      toast.error(language === "es" ? "Debes aceptar la política de privacidad." : "Please accept the privacy policy.");
      return;
    }
    const formData = new FormData(e.currentTarget);
    setIsSubmitting(true);
    try {
      const leadData = {
        nombre: formData.get('nombre') as string,
        apellidos: formData.get('apellidos') as string,
        email: formData.get('email') as string,
        telefono: formData.get('telefono') as string,
        perfil_inversor: (formData.get('perfil') as string) || null,
        mensaje: (formData.get('mensaje') as string) || null,
        variant,
        accept_nda: acceptNda,
        accept_privacy: acceptPrivacy
      };
      await saveInvestorLead(leadData);
      supabase.functions.invoke('send-lead-notification', { body: leadData }).catch((err) => console.error('Email notification error:', err));
      setIsSubmitted(true);
      toast.success(variant === "dossier" ? t.form.successToastDossier : t.form.successToastContact);
    } catch (error) {
      console.error('Error saving lead:', error);
      toast.error(t.form.errorToast);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setAcceptNda(false);
    setAcceptPrivacy(false);
    onOpenChange(false);
  };

  if (isSubmitted) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-serif text-2xl text-foreground mb-4">{t.form.successTitle}</h3>
            <p className="text-muted-foreground mb-6">
              {variant === "dossier" ? t.form.successDossier : t.form.successContact}
            </p>
            <Button onClick={handleClose}>{t.form.close}</Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">
            {variant === "dossier" ? t.form.requestDossier : t.form.scheduleCall}
          </DialogTitle>
          <DialogDescription>
            {variant === "dossier" ? t.form.dossierDesc : t.form.contactDesc}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">{t.form.firstName} *</Label>
              <Input id="nombre" name="nombre" required placeholder={t.form.firstNamePlaceholder} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apellidos">{t.form.lastName} *</Label>
              <Input id="apellidos" name="apellidos" required placeholder={t.form.lastNamePlaceholder} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t.form.email} *</Label>
            <Input id="email" name="email" type="email" required placeholder="you@email.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="telefono">{t.form.phone} *</Label>
            <Input id="telefono" name="telefono" type="tel" required placeholder="+34 600 000 000" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="perfil">{t.form.investorProfile}</Label>
            <Input id="perfil" name="perfil" placeholder={t.form.investorProfilePlaceholder} />
          </div>

          {variant === "contact" && (
            <div className="space-y-2">
              <Label htmlFor="mensaje">{t.form.message}</Label>
              <Textarea id="mensaje" name="mensaje" placeholder={t.form.messagePlaceholder} rows={3} />
            </div>
          )}

          <div className="flex items-start space-x-3 py-2">
            <Checkbox id="nda" checked={acceptNda} onCheckedChange={(checked) => setAcceptNda(checked as boolean)} />
            <Label htmlFor="nda" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
              {t.form.ndaLabel}
            </Label>
          </div>

          <LeadPrivacyConsent id="investor-privacy" checked={acceptPrivacy} onChange={setAcceptPrivacy} />

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting || !acceptNda || !acceptPrivacy}>
            {isSubmitting ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{t.form.sending}</>
            ) : (
              <><FileText className="w-4 h-4 mr-2" />{variant === "dossier" ? t.form.submitDossier : t.form.submitContact}</>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
