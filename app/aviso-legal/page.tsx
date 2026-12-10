import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: `Aviso legal y condiciones de uso de ${site.name}.`,
  robots: { index: false, follow: true },
};

export default function AvisoLegal() {
  return (
    <LegalLayout title="Aviso legal" updated="diciembre de 2026">
      <h2>1. Titular del sitio web</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSICE), se informa de los datos
        del titular de este sitio web:
      </p>
      <ul>
        <li>
          <strong>Denominación:</strong> {site.name} (PLACEHOLDER — razón social
          completa)
        </li>
        <li>
          <strong>NIF/CIF:</strong> PLACEHOLDER
        </li>
        <li>
          <strong>Domicilio:</strong> PLACEHOLDER
        </li>
        <li>
          <strong>Correo electrónico:</strong>{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
      </ul>

      <h2>2. Objeto</h2>
      <p>
        El presente aviso legal regula el uso del sitio web {site.url}. La
        navegación por el sitio atribuye la condición de usuario e implica la
        aceptación plena de todas las cláusulas aquí recogidas.
      </p>

      <h2>3. Propiedad intelectual e industrial</h2>
      <p>
        Todos los contenidos del sitio (textos, fotografías, carteles, vídeos,
        logotipos, diseño y código) son titularidad del titular o de terceros
        que han autorizado su uso, y están protegidos por la normativa de
        propiedad intelectual e industrial. Queda prohibida su reproducción sin
        autorización expresa.
      </p>

      <h2>4. Responsabilidad</h2>
      <p>
        El titular no se hace responsable de los daños derivados del uso
        indebido del sitio ni de los contenidos de sitios de terceros enlazados
        (por ejemplo, plataformas de venta de entradas o YouTube).
      </p>

      <h2>5. Legislación aplicable</h2>
      <p>
        Las presentes condiciones se rigen por la legislación española. Para
        cualquier controversia, las partes se someten a los juzgados y
        tribunales que correspondan conforme a derecho.
      </p>
    </LegalLayout>
  );
}
