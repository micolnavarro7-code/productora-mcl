import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Política de privacidad y protección de datos de ${site.name}.`,
  robots: { index: false, follow: true },
};

export default function Privacidad() {
  return (
    <LegalLayout title="Política de privacidad" updated="diciembre de 2026">
      <h2>1. Responsable del tratamiento</h2>
      <p>
        El responsable del tratamiento de los datos personales recogidos a
        través de este sitio es {site.name} (PLACEHOLDER — datos completos en el{" "}
        <a href="/aviso-legal">aviso legal</a>). Puedes contactar en{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>2. Datos que recabamos</h2>
      <p>
        Recogemos únicamente los datos que nos facilitas voluntariamente a
        través del formulario de contacto (nombre, correo electrónico, motivo y
        mensaje), con la finalidad de atender tu consulta o solicitud de
        contratación.
      </p>

      <h2>3. Legitimación</h2>
      <p>
        La base jurídica del tratamiento es tu consentimiento al enviar el
        formulario y el interés legítimo en responder a tu comunicación
        (Reglamento (UE) 2016/679, RGPD, y LOPDGDD 3/2018).
      </p>

      <h2>4. Conservación</h2>
      <p>
        Conservaremos tus datos durante el tiempo necesario para atender tu
        solicitud y, posteriormente, durante los plazos legalmente exigibles.
      </p>

      <h2>5. Derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión,
        oposición, limitación y portabilidad escribiendo a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. También puedes
        presentar una reclamación ante la Agencia Española de Protección de
        Datos (www.aepd.es).
      </p>

      <h2>6. Terceros</h2>
      <p>
        Este sitio incrusta vídeos de YouTube y puede enlazar a plataformas de
        venta de entradas y redes sociales. Dichos servicios tienen sus propias
        políticas de privacidad, que te recomendamos consultar.
      </p>
    </LegalLayout>
  );
}
