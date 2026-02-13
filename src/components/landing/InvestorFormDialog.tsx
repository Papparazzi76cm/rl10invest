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

interface InvestorFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  variant: "dossier" | "contact";
}

export function InvestorFormDialog({ open, onOpenChange, variant }: InvestorFormDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [acceptNda, setAcceptNda] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!acceptNda) {
      toast.error("Please accept the confidentiality agreement");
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
        accept_nda: acceptNda
      };

      const { error } = await supabase.from('investor_leads').insert(leadData);
      if (error) throw error;

      supabase.functions.invoke('send-lead-notification', {
        body: leadData,
      }).catch((err) => console.error('Email notification error:', err));

      setIsSubmitted(true);
      toast.success(
        variant === "dossier" 
          ? "Request sent. You will receive the dossier shortly."
          : "Request received. We will be in touch soon."
      );
    } catch (error) {
      console.error('Error saving lead:', error);
      toast.error("Error submitting the request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setAcceptNda(false);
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
            <h3 className="font-serif text-2xl text-foreground mb-4">Request sent!</h3>
            <p className="text-muted-foreground mb-6">
              {variant === "dossier" 
                ? "You will receive the investment dossier in your email within the next 24 hours."
                : "A member of our team will contact you to schedule the call."
              }
            </p>
            <Button onClick={handleClose}>Close</Button>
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
            {variant === "dossier" ? "Request investment dossier" : "Schedule a confidential call"}
          </DialogTitle>
          <DialogDescription>
            {variant === "dossier" 
              ? "Fill in your details to receive the full dossier with all financial and operational information."
              : "Fill in your details and we will contact you to schedule a call."
            }
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">First name *</Label>
              <Input id="nombre" name="nombre" required placeholder="Your first name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apellidos">Last name *</Label>
              <Input id="apellidos" name="apellidos" required placeholder="Your last name" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" name="email" type="email" required placeholder="you@email.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="telefono">Phone *</Label>
            <Input id="telefono" name="telefono" type="tel" required placeholder="+34 600 000 000" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="perfil">Investor profile</Label>
            <Input id="perfil" name="perfil" placeholder="E.g. Private investor, Family Office, etc." />
          </div>

          {variant === "contact" && (
            <div className="space-y-2">
              <Label htmlFor="mensaje">Message (optional)</Label>
              <Textarea 
                id="mensaje" 
                name="mensaje"
                placeholder="Tell us more about your interest in this investment..."
                rows={3}
              />
            </div>
          )}

          <div className="flex items-start space-x-3 py-2">
            <Checkbox 
              id="nda" 
              checked={acceptNda}
              onCheckedChange={(checked) => setAcceptNda(checked as boolean)}
            />
            <Label htmlFor="nda" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
              I accept the confidentiality agreement (NDA) and authorise the processing of my personal data 
              to receive information about this investment opportunity.
            </Label>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <FileText className="w-4 h-4 mr-2" />
                {variant === "dossier" ? "Request dossier" : "Submit request"}
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
