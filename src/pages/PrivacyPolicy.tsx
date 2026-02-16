import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-3xl mx-auto px-4 py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8">Política de Privacidad</h1>

        <div className="prose prose-neutral max-w-none space-y-6 text-foreground/80 text-sm leading-relaxed">

          <section>
            <h2 className="text-lg font-semibold text-foreground">1. Responsable del tratamiento</h2>
            <ul className="list-none space-y-1 pl-0">
              <li><strong>Razón social:</strong> Explotaciones Pertierra S.L.</li>
              <li><strong>CIF:</strong> B-10658847</li>
              <li><strong>Domicilio social:</strong> C/ Cefeo 7, Bloque F, puerta 4, 29660 Marbella (Málaga)</li>
              <li><strong>Email de contacto:</strong> info@rl10invest.com</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">2. Finalidad del tratamiento de datos</h2>
            <p>En Explotaciones Pertierra S.L. tratamos la información que nos facilitan las personas interesadas con las siguientes finalidades:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Gestionar las solicitudes de información y contacto realizadas a través del sitio web.</li>
              <li>Enviar el dossier de inversión solicitado por el usuario.</li>
              <li>Mantener comunicaciones relacionadas con la oportunidad de inversión presentada.</li>
              <li>Cumplir con las obligaciones legales aplicables.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">3. Legitimación</h2>
            <p>La base legal para el tratamiento de sus datos es:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Consentimiento del interesado:</strong> al completar y enviar cualquiera de los formularios del sitio web, el usuario acepta expresamente el tratamiento de sus datos para las finalidades indicadas.</li>
              <li><strong>Interés legítimo:</strong> para la gestión de consultas comerciales y el mantenimiento de relaciones con potenciales inversores.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">4. Datos recopilados</h2>
            <p>Los datos personales que podemos recopilar a través de los formularios del sitio web incluyen:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Nombre y apellidos</li>
              <li>Dirección de correo electrónico</li>
              <li>Número de teléfono</li>
              <li>Perfil inversor (opcional)</li>
              <li>Mensaje o comentarios adicionales (opcional)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">5. Conservación de los datos</h2>
            <p>Los datos personales proporcionados se conservarán mientras exista un interés mutuo para mantener la relación comercial y durante el plazo necesario para cumplir con las obligaciones legales aplicables. Una vez finalizadas estas necesidades, los datos serán suprimidos con las medidas de seguridad adecuadas.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">6. Destinatarios</h2>
            <p>Los datos personales no serán cedidos a terceros, salvo obligación legal. No se realizan transferencias internacionales de datos fuera del Espacio Económico Europeo.</p>
            <p>Para la prestación de ciertos servicios, podemos utilizar proveedores de servicios tecnológicos (alojamiento web, correo electrónico) que actúan como encargados de tratamiento y con los que se han firmado los correspondientes acuerdos de confidencialidad y tratamiento de datos.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">7. Derechos del interesado</h2>
            <p>Cualquier persona tiene derecho a obtener confirmación sobre si estamos tratando datos personales que le conciernan. Las personas interesadas tienen derecho a:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Acceso:</strong> conocer qué datos personales estamos tratando.</li>
              <li><strong>Rectificación:</strong> solicitar la modificación de datos inexactos o incompletos.</li>
              <li><strong>Supresión:</strong> solicitar la eliminación de sus datos cuando ya no sean necesarios.</li>
              <li><strong>Limitación:</strong> solicitar la limitación del tratamiento en determinadas circunstancias.</li>
              <li><strong>Portabilidad:</strong> recibir los datos en un formato estructurado y de uso común.</li>
              <li><strong>Oposición:</strong> oponerse al tratamiento de sus datos.</li>
            </ul>
            <p>Para ejercer estos derechos, puede dirigirse a <a href="mailto:info@rl10invest.com" className="text-primary hover:underline">info@rl10invest.com</a>, indicando su solicitud junto con una copia de su DNI o documento identificativo equivalente.</p>
            <p>Asimismo, le informamos de su derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.aepd.es</a>) si considera que el tratamiento no se ajusta a la normativa vigente.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">8. Medidas de seguridad</h2>
            <p>Explotaciones Pertierra S.L. ha adoptado las medidas técnicas y organizativas necesarias para garantizar la seguridad e integridad de los datos de carácter personal, así como para evitar su alteración, pérdida, tratamiento o acceso no autorizado.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">9. Política de cookies</h2>
            <p>Este sitio web utiliza cookies técnicas estrictamente necesarias para su funcionamiento. No se utilizan cookies de seguimiento ni publicitarias. Para más información, puede contactarnos en la dirección indicada.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">10. Modificaciones</h2>
            <p>Explotaciones Pertierra S.L. se reserva el derecho a modificar la presente política de privacidad para adaptarla a novedades legislativas o jurisprudenciales. En dichos supuestos, se anunciará en esta página los cambios introducidos con razonable antelación a su puesta en práctica.</p>
          </section>

          <p className="text-xs text-foreground/50 pt-4 border-t border-border">
            Última actualización: febrero 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
