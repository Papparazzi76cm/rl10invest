import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Loader2, CheckCircle2, Download } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { saveInvestorLead } from "@/lib/investor-leads";
import { LeadPrivacyConsent } from "./LeadPrivacyConsent";
import { useLanguage } from "@/contexts/LanguageContext";

interface DossierFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DossierFormDialog({ open, onOpenChange }: DossierFormDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { t } = useLanguage();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);

  const isFormValid = nombre.trim() !== "" && email.trim() !== "" && telefono.trim() !== "" && acceptPrivacy;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    try {
      const leadData = {
        nombre,
        apellidos: "-",
        email,
        telefono,
        variant: "dossier",
        accept_nda: false,
        accept_privacy: acceptPrivacy,
      };
      await saveInvestorLead(leadData);

      supabase.functions.invoke("send-lead-notification", { body: leadData }).catch((err) => console.error("Email notification error:", err));

      setIsSubmitted(true);

      // Trigger download
      const link = document.createElement("a");
      link.href = "/Dossier_Actualizado.pdf";
      link.download = "Dossier_Inversion_Los_Patos.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success(t.dossierForm.successToast);
    } catch (error) {
      console.error("Error saving lead:", error);
      toast.error(t.form.errorToast);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setNombre("");
    setEmail("");
    setTelefono("");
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
            <h3 className="font-serif text-2xl text-foreground mb-4">{t.dossierForm.successTitle}</h3>
            <p className="text-muted-foreground mb-6">{t.dossierForm.successDesc}</p>
            <Button onClick={handleClose}>{t.form.close}</Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">{t.dossierForm.title}</DialogTitle>
          <DialogDescription>{t.dossierForm.description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="dossier-nombre">{t.form.firstName} *</Label>
            <Input
              id="dossier-nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              placeholder={t.form.firstNamePlaceholder}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dossier-email">{t.form.email} *</Label>
            <Input
              id="dossier-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@email.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dossier-telefono">{t.form.phone} *</Label>
            <Input
              id="dossier-telefono"
              type="tel"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              required
              placeholder="+34 600 000 000"
            />
          </div>

          <LeadPrivacyConsent id="dossier-privacy" checked={acceptPrivacy} onChange={setAcceptPrivacy} />

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={!isFormValid || isSubmitting}
          >
            {isSubmitting ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{t.form.sending}</>
            ) : (
              <><Download className="w-4 h-4 mr-2" />{t.dossierForm.downloadButton}</>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
