# Mister Chaise Longue — Web

Web de la productora (teatro, audiovisual, podcast y documentales).
Next.js 16 (App Router) · TypeScript · Tailwind CSS v4. Modo oscuro, mobile-first.

## Arrancar en local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run start    # servir el build
```

## ⚙️ Cómo actualizar el contenido (sin tocar código)

**Casi todo el contenido vive en un único archivo:** [`data/content.ts`](./data/content.ts).

| Quiero… | Edito en `data/content.ts` |
|---|---|
| Añadir / editar una **función de gira** | array `funciones` |
| Añadir / editar un **proyecto** (teatro o audiovisual) | array `proyectos` |
| Nuevo **episodio de podcast** | array `episodios` (el primero es el "destacado") |
| Añadir un **documental** | array `documentales` |
| Cambiar el **equipo** | array `equipo` |
| Teatros / **colaboradores** | array `colaboradores` |
| Recortes de **prensa** | array `prensa` |
| Textos de "quiénes somos" | objeto `textoProductora` |

Datos globales (nombre, dominio, correos, redes): [`lib/site.ts`](./lib/site.ts).

### Estados y etiquetas útiles
- Gira → `estado`: `"venta"` (A la venta), `"ultimas"` (Últimas entradas), `"agotado"`.
- Proyecto → `estado`: `"en-gira"`, `"en-cartel"`, `"proximamente"`, `"finalizado"`. Marca `destacado: true` para que salga en la portada.
- Las funciones con fecha pasada se mueven solas al histórico plegado de `/gira`.

## 🖼️ Imágenes, vídeos y PDFs

Mientras no haya material real, la web muestra **placeholders de marca**:
- **Carteles / fotos:** se generan con color de marca. Para usar los reales, sube la imagen a `public/` (p. ej. `public/carteles/mi-cartel.jpg`) y pon esa ruta en el campo `cartel` / `foto` del dato correspondiente.
- **Vídeos de YouTube:** pon el ID del vídeo (lo que va tras `v=` en la URL de YouTube) en `trailerYoutubeId` / `youtubeId`. Mientras ponga algo con `PLACEHOLDER`, se ve un marcador. Los vídeos usan *youtube-nocookie* y carga diferida (click-to-load).
- **Dossiers PDF / kit de prensa:** súbelos a `public/dossiers/…` y `public/prensa/…` con los nombres indicados en los enlaces.
- **Logo:** reconstrucción vectorial en `components/Logo.tsx` y favicon en `app/icon.svg`. Sustituir por el oficial cuando llegue.

## 📝 Páginas

Inicio · Proyectos (+ ficha por proyecto) · Gira · Podcast · Documentales ·
Equipo · Prensa · Contacto · Legales (aviso legal, privacidad, cookies).

## 🔎 SEO y accesibilidad

- Títulos y meta descripciones por página; Open Graph con imagen de marca
  (`app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, `manifest`.
- Favicon a partir del sello circular (`app/icon.svg`).
- Una sola `h1` por página, contraste alto (AA), textos alternativos, formulario con etiquetas.
- Cambia el dominio en `lib/site.ts` (`url`) antes de publicar.

## ⚠️ Pendiente antes de producción

- Sustituir **todo el contenido placeholder** por el material real del cliente.
- Revisar los **textos legales** (aviso legal, privacidad, cookies) con un profesional.
- Conectar el **formulario de contacto** a un backend/servicio (p. ej. Formspree o una
  API route). Ahora mismo abre el cliente de correo del visitante como solución temporal.
