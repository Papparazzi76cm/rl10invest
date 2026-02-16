import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const LegalNotice = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-3xl mx-auto px-4 py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8">Aviso Legal</h1>

        <div className="prose prose-neutral max-w-none space-y-6 text-foreground/80 text-sm leading-relaxed">

          <section>
            <h2 className="text-lg font-semibold text-foreground">1. Datos identificativos</h2>
            <p>En cumplimiento del deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSICE), a continuación se reflejan los siguientes datos:</p>
            <ul className="list-none space-y-1 pl-0">
              <li><strong>Razón social:</strong> Explotaciones Pertierra S.L.</li>
              <li><strong>CIF:</strong> B-10658847</li>
              <li><strong>Domicilio social:</strong> C/ Cefeo 7, Bloque F, puerta 4, 29660 Marbella (Málaga)</li>
              <li><strong>Email de contacto:</strong> info@rl10invest.com</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">2. Objeto</h2>
            <p>El presente sitio web tiene como finalidad dar a conocer una oportunidad de inversión inmobiliaria consistente en un negocio de alquiler vacacional operativo en la Costa del Sol, así como facilitar el contacto con potenciales inversores interesados.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">3. Propiedad intelectual e industrial</h2>
            <p>El sitio web, incluyendo a título enunciativo pero no limitativo su programación, edición, compilación y demás elementos necesarios para su funcionamiento, los diseños, logotipos, textos, fotografías y/o gráficos, son propiedad de Explotaciones Pertierra S.L. o, en su caso, dispone de licencia o autorización expresa por parte de los autores.</p>
            <p>Todos los contenidos del sitio web se encuentran debidamente protegidos por la normativa de propiedad intelectual e industrial. Independientemente de la finalidad para la que fueran destinados, la reproducción total o parcial, uso, explotación, distribución y comercialización requiere en todo caso la autorización escrita previa por parte de Explotaciones Pertierra S.L.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">4. Exclusión de garantías y responsabilidad</h2>
            <p>Explotaciones Pertierra S.L. no se hace responsable, en ningún caso, de los daños y perjuicios de cualquier naturaleza que pudieran ocasionar, a título enunciativo: errores u omisiones en los contenidos, falta de disponibilidad del sitio web o la transmisión de virus o programas maliciosos en los contenidos, a pesar de haber adoptado todas las medidas tecnológicas necesarias para evitarlo.</p>
            <p>La información financiera y operativa presentada en este sitio web tiene carácter orientativo y está sujeta a verificación documental. No constituye una oferta vinculante ni un asesoramiento financiero. Se recomienda a los potenciales inversores realizar su propio análisis de due diligence.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">5. Enlaces de terceros</h2>
            <p>En el caso de que en el sitio web se dispusiesen enlaces o hipervínculos hacia otros sitios de Internet, Explotaciones Pertierra S.L. no ejercerá ningún tipo de control sobre dichos sitios y contenidos. En ningún caso asumirá responsabilidad alguna por los contenidos de algún enlace perteneciente a un sitio web ajeno.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">6. Ley aplicable y jurisdicción</h2>
            <p>Para la resolución de todas las controversias o cuestiones relacionadas con el presente sitio web o de las actividades en él desarrolladas, será de aplicación la legislación española, a la que se someten expresamente las partes, siendo competentes para la resolución de todos los conflictos derivados o relacionados con su uso los Juzgados y Tribunales de Marbella (Málaga).</p>
          </section>

          <p className="text-xs text-foreground/50 pt-4 border-t border-border">
            Última actualización: febrero 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default LegalNotice;
