import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: `Política de cookies de ${site.name}.`,
  robots: { index: false, follow: true },
};

export default function Cookies() {
  return (
    <LegalLayout title="Política de cookies" updated="diciembre de 2026">
      <h2>1. ¿Qué son las cookies?</h2>
      <p>
        Las cookies son pequeños archivos que se descargan en tu dispositivo al
        navegar por un sitio web y permiten, entre otras cosas, recordar
        preferencias o medir el uso del sitio.
      </p>

      <h2>2. Cookies que utilizamos</h2>
      <p>
        Este sitio es, por diseño, muy ligero. Actualmente:
      </p>
      <ul>
        <li>
          <strong>Técnicas / necesarias:</strong> imprescindibles para el
          funcionamiento del sitio. No requieren consentimiento.
        </li>
        <li>
          <strong>De terceros (YouTube):</strong> los vídeos se cargan solo
          cuando pulsas «reproducir» (modo <em>youtube-nocookie</em>), de modo
          que no se instalan cookies de YouTube hasta ese momento.
        </li>
        <li>
          <strong>Analíticas (PLACEHOLDER):</strong> si en el futuro se añade
          una herramienta de analítica, deberá detallarse aquí y recabarse el
          consentimiento previo.
        </li>
      </ul>

      <h2>3. Gestión de cookies</h2>
      <p>
        Puedes permitir, bloquear o eliminar las cookies instaladas mediante la
        configuración de tu navegador. Consulta la ayuda de tu navegador para
        más información.
      </p>

      <h2>4. Más información</h2>
      <p>
        Para cualquier duda sobre esta política, escríbenos a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalLayout>
  );
}
