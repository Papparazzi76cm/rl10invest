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
      toast.error("Por favor, acepta el acuerdo de confidencialidad");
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

      // Send email notification (non-blocking)
      supabase.functions.invoke('send-lead-notification', {
        body: leadData,
      }).catch((err) => console.error('Email notification error:', err));

      setIsSubmitted(true);
      toast.success(
        variant === "dossier" 
          ? "Solicitud enviada. Recibirás el dossier en breve."
          : "Solicitud recibida. Nos pondremos en contacto contigo."
      );
    } catch (error) {
      console.error('Error saving lead:', error);
      toast.error("Error al enviar la solicitud. Por favor, inténtalo de nuevo.");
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
            <h3 className="font-serif text-2xl text-foreground mb-4">¡Solicitud enviada!</h3>
            <p className="text-muted-foreground mb-6">
              {variant === "dossier" 
                ? "Recibirás el dossier de inversión en tu correo electrónico en las próximas 24 horas."
                : "Un miembro de nuestro equipo se pondrá en contacto contigo para agendar la llamada."
              }
            </p>
            <Button onClick={handleClose}>Cerrar</Button>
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
            {variant === "dossier" ? "Solicitar dossier de inversión" : "Agendar llamada confidencial"}
          </DialogTitle>
          <DialogDescription>
            {variant === "dossier" 
              ? "Completa tus datos para recibir el dossier completo con toda la información financiera y operativa."
              : "Completa tus datos y nos pondremos en contacto para agendar una llamada."
            }
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre *</Label>
              <Input id="nombre" name="nombre" required placeholder="Tu nombre" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apellidos">Apellidos *</Label>
              <Input id="apellidos" name="apellidos" required placeholder="Tus apellidos" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" name="email" type="email" required placeholder="tu@email.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="telefono">Teléfono *</Label>
            <Input id="telefono" name="telefono" type="tel" required placeholder="+34 600 000 000" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="perfil">Perfil de inversor</Label>
            <Input id="perfil" name="perfil" placeholder="Ej: Inversor privado, Family Office, etc." />
          </div>

          {variant === "contact" && (
            <div className="space-y-2">
              <Label htmlFor="mensaje">Mensaje (opcional)</Label>
              <Textarea 
                id="mensaje" 
                name="mensaje"
                placeholder="Cuéntanos más sobre tu interés en esta inversión..."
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
              Acepto el acuerdo de confidencialidad (NDA) y autorizo el tratamiento de mis datos 
              personales para recibir información sobre esta oportunidad de inversión.
            </Label>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <FileText className="w-4 h-4 mr-2" />
                {variant === "dossier" ? "Solicitar dossier" : "Enviar solicitud"}
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}