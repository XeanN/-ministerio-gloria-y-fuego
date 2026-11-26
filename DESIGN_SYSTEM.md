# DESIGN_SYSTEM.md — Ministerio Gloria y Fuego

> **Sistema de Diseño Oficial — Plataforma Cristiana Multimedia**
> Dirección estética: luminosa, orgánica, serena y profundamente acogedora.
> Inspiración: calidez humana y comunitaria de **Más Impulso Global** (sección Nosotros/Play), serenidad institucional de **Casa de Dios**, y excelencia audiovisual/editorial de **Enlace** y **e625**.

---

## 1. Principios de Diseño y Experiencia

> **Propósito:** *"La oración es gratuita. La colaboración es voluntaria. La comunidad es para todos."*

1. **Luminosidad cálida, nunca clínica:** La interfaz respira paz. Evitamos fondos blanco puro `#FFFFFF` y bordes grises fríos `#E5E7EB`; trabajamos sobre lino cálido, arena suave y salvia luminosa.
2. **Lenguaje visual anti-plano:** Se acabaron las grillas monótonas de tarjetas idénticas. Alternamos composiciones asimétricas 50/50 con fotografía superpuesta, *bento-grids* visuales, tiras horizontales interactivas y separadores curvos suaves.
3. **Jerarquía humana y accesible:** Tipografía serif editorial (`Lora`) para titulares con profundidad espiritual, combinada con sans-serif geométrica y cálida (`Plus Jakarta Sans`) para lectura ágil, navegación y botones.
4. **Multimedia sin fricción:** Hero con soporte para video ambient silencioso, reproductores embebidos limpios (YouTube / Facebook Live), tarjetas de recursos con vista previa y lector bíblico sin distracciones.
5. **Baja presión y claridad total:** La oración es el recorrido principal. Las colaboraciones económicas son voluntarias y transparentes. Si un dato oficial aún está pendiente en `src/lib/site.ts`, se muestra `<PendingNote />` en lugar de inventar información.
6. **Accesibilidad obligatoria (WCAG AA):**
   - Diseño *mobile-first* con áreas de toque mínimas de `44×44 px`.
   - Respeto estricto a `@media (prefers-reduced-motion: reduce)`.
   - Sin popups invasivos ni reproducción automática con sonido.

---

## 2. Paleta de Colores (Paz, Serenidad y Calidez)

Toda la paleta vive en `src/app/globals.css` dentro de `@theme` y `:root` (Tailwind CSS v4, sin `tailwind.config.ts`).

### 2.1 Tokens Principales

| Rol | Nombre | Hex | Token CSS / Tailwind v4 | Uso obligatorio |
|---|---|---|---|---|
| **Fondo Principal** | Blanco Lino Cálido | `#FAF8F5` | `--color-linen` / `bg-background` / `bg-ivory` | Fondo base del `body` y secciones principales. **Prohibido usar `#FFFFFF` puro como fondo general.** |
| **Fondo Secundario** | Arena Suave | `#F2EFE9` | `--color-sand` / `bg-sand` / `bg-muted` | Secciones alternas, contenedores editoriales, tarjetas suaves y barras laterales. |
| **Fondo Alterno** | Verde Salvia Muy Claro | `#EEF3F0` | `--color-sage-light` / `bg-sage` | Bloques de descanso visual, secciones familiares, avisos de bienvenida. |
| **Color Primario** | Azul Marino Sereno | `#1B365D` | `--color-marine` / `bg-night` / `text-marine` | Paz y confianza. Navegación, CTAs institucionales, bloques de contraste, footer y tintado de sombras. |
| **Color Secundario** | Verde Salvia | `#4A6B5D` | `--color-sage-brand` / `bg-calm` / `text-calm` | Esperanza y vida. Botones de acción pastoral (oración, lectura), enlaces activos, anillos de foco. |
| **Acento Luminoso** | Ámbar Dorado Suave | `#C88A36` | `--color-amber` / `bg-amber` / `text-amber` | Luz, gloria y fuego. Micro-acentos, badges destacados, detalles del emblema, iconos cálidos. |
| **Acento Hover** | Ámbar Profundo | `#B07628` | `--color-amber-hover` | Estado `:hover` y `:active` de acciones en ámbar dorado. |
| **Texto Titulares** | Carbón Cálido | `#1F2421` | `--color-charcoal` / `text-foreground` | Títulos `h1–h4`, citas destacadas y etiquetas de alto contraste. |
| **Texto Párrafos** | Gris Pizarra Suave | `#525B56` | `--color-slate-soft` / `text-muted-foreground` | Párrafos, descripciones, metadatos, fechas y pies de foto. |
| **Bordes Cálidos** | Arena Borde | `#E2DDD3` | `--border` / `border-border` | Divisores sutiles y contornos orgánicos (nunca `#E5E7EB`). |

### 2.2 Reglas de Contraste y Combinaciones Seguras

- **Sobre `#FAF8F5` (Lino Cálido) o `#F2EFE9` (Arena Suave):**
  - Títulos en `#1F2421` (contraste ~14.5:1) o `#1B365D` (contraste ~11.1:1).
  - Párrafos en `#525B56` (contraste ~6.4:1).
  - Botones primarios en `#1B365D` o `#4A6B5D` con texto `#FAF8F5`.
  - Acento `#C88A36` como texto grande/ícono o fondo de botón con texto `#1F2421` / `#FAF8F5` (usar `#B07628` o `#1F2421` cuando se requiera texto pequeño sobre fondo claro).
- **Sobre `#1B365D` (Marino Sereno):**
  - Titulares en `#FAF8F5`, párrafos en `#FAF8F5/80`, acentos en `#C88A36`.
- **Prohibiciones:**
  - Prohibido usar `#FFFFFF` sólido como fondo general de página o como cuadrícula repetitiva de tarjetas blancas.
  - Prohibido usar `#000000` puro en textos o sombras; todas las sombras llevan tinte marino `rgba(27, 54, 93, ...)`.

---

## 3. Tipografía con Calidez Humana

Configurada en `src/app/layout.tsx` mediante `next/font/google` y mapeada en `src/app/globals.css`.

### 3.1 Familias Tipográficas

| Uso | Fuente | Variable CSS | Pesos | Carácter |
|---|---|---|---|---|
| **Titulares (`h1, h2, h3`) y citas** | `Lora` | `--font-lora` → `--font-serif` | `400, 500, 600, 700` (+ *italic*) | Serif orgánica, editorial y cercana; transmite serenidad y profundidad espiritual. |
| **Textos, UI, botones y navegación** | `Plus Jakarta Sans` | `--font-jakarta` → `--font-sans` | `400, 500, 600, 700` | Sans-serif humanista de curvas suaves; clara y acogedora en pantallas móviles y desktop. |

### 3.2 Implementación en `src/app/layout.tsx`

```tsx
import { Lora, Plus_Jakarta_Sans } from "next/font/google";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
```

### 3.3 Escala Tipográfica

| Nivel | Clases Tailwind | Uso |
|---|---|---|
| **Hero Display** | `font-serif text-[2.5rem] sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight font-medium` | Titular principal de portada (`/`). |
| **H1 Interior** | `font-serif text-3xl sm:text-5xl leading-[1.12] tracking-tight font-semibold` | Encabezados de secciones (`/en-vivo`, `/recursos`, `/nosotros`). |
| **H2 Sección** | `font-serif text-2xl sm:text-4xl leading-snug font-semibold` | Títulos de bloque y subsecciones. |
| **H3 Tarjeta / Bloque** | `font-serif text-xl sm:text-2xl leading-snug font-medium` | Títulos de prédicas, enseñanzas y tarjetas editoriales. |
| **Lectura Editorial / Biblia** | `font-serif text-lg sm:text-[1.2rem] leading-[1.85] max-w-[65ch]` | Pasajes bíblicos y devocionales de lectura prolongada. |
| **Body UI** | `font-sans text-base leading-7 text-slate-soft` | Párrafos generales, formularios y descripciones. |
| **Eyebrow / Badge** | `font-sans text-xs font-semibold uppercase tracking-[0.16em]` | Etiquetas superiores de sección y categorías por ministerio. |

---

## 4. Lenguaje Visual Anti-Plano

### 4.1 Superficies, Bordes y Sombras Cálidas

- **Radios orgánicos:**
  - `rounded-2xl` (`1rem`): tarjetas compactas, controles de formulario, modales y badges amplios.
  - `rounded-3xl` (`1.5rem`) y `rounded-[2rem]`: contenedores multimedia, fotografías, reproductores de video y bloques destacados.
  - `rounded-full`: píldoras de categoría, avatares y botones secundarios flotantes.
- **Sombras difusas con tinte marino cálido** (definidas como utilidades en `globals.css`):
  - **Reposo elevado:** `shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]` (`.shadow-warm`)
  - **Hover / Modal:** `shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]` (`.shadow-warm-lg`)
- **Glassmorphism cálido en barras flotantes:**
  - `bg-[#FAF8F5]/80 backdrop-blur-md border border-[#1B365D]/10`
  - Sobre imágenes oscuras o video: `bg-[#1B365D]/65 backdrop-blur-md border border-[#FAF8F5]/15 text-[#FAF8F5]`
- **Gradientes radiales sutiles de luz cálida:**
  ```css
  background-image:
    radial-gradient(ellipse at 82% 22%, rgba(200, 138, 54, 0.14), transparent 45%),
    radial-gradient(ellipse at 14% 92%, rgba(74, 107, 93, 0.12), transparent 48%);
  ```

### 4.2 Separadores Curvos Suaves entre Secciones

Para evitar cortes horizontales rígidos entre fondos (`#FAF8F5` → `#F2EFE9` → `#EEF3F0` → `#1B365D`), usar separadores SVG orgánicos (`aria-hidden="true"`) de curvatura suave (`h-10 sm:h-16 w-full`) que heredan el color de relleno de la sección siguiente:

```tsx
<div aria-hidden="true" className="overflow-hidden leading-none">
  <svg viewBox="0 0 1440 72" fill="none" className="h-10 w-full sm:h-16" preserveAspectRatio="none">
    <path d="M0,32 C360,72 1080,0 1440,40 L1440,72 L0,72 Z" className="fill-sand" />
  </svg>
</div>
```

### 4.3 Patrones de Composición (Anti-Grilla Monótona)

**Prohibido:** grillas de 3 o 4 columnas con tarjetas blancas idénticas (`bg-white border-gray-200`).
**Obligatorio alternar** entre secciones consecutivas:

1. **Asimétrico 50/50 con fotos superpuestas:** Columna narrativa con mucho aire (`py-20 lg:py-28`) + composición visual con foto principal `rounded-[2rem]`, segunda imagen o tarjeta flotante superpuesta (`-bottom-6 left-6 backdrop-blur-md`) y halo radial ámbar.
2. **Bento-Grid Visual:** Bloque protagonista (`col-span-2 row-span-2`) en marino `#1B365D` o con fotografía a sangre, acompañado de bloques secundarios asimétricos en `#F2EFE9` y `#EEF3F0`.
3. **Tira Horizontal Interactiva (Play / Series / Recursos):** Carrusel con `flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4` y controles suaves en desktop, ideal para series de prédicas, juegos bíblicos y recursos por edad.

---

## 5. Componentes Clave y Especificaciones

### 5.1 Barra de Navegación (Transparente → Sólida al Scroll)

- **Estado inicial (`scrollY <= 24` sobre Hero):** Fondo transparente o halo superior muy sutil, texto `#1F2421` (sobre Hero luminoso) o `#FAF8F5` (sobre Hero con video oscuro).
- **Estado con scroll (`scrollY > 24`):** Transición suave `transition-all duration-300` a barra flotante o fija con `bg-[#FAF8F5]/88 backdrop-blur-md border-b border-[#1B365D]/10 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]`.
- **CTA único en barra:** Botón pill (`rounded-full`) en `#4A6B5D` o `#C88A36` hacia `/peticiones` (*Pedir oración*).
- **Menú móvil:** Drawer cálido en `#FAF8F5` con enlaces de altura mínima `48px` (`min-h-12`).

### 5.2 Sección Hero Editorial & Video Ambient

- **Soporte multimedia:** Contenedor `rounded-3xl` o fondo a sangre con `<video autoPlay muted loop playsInline poster="...">` sin sonido; si `prefers-reduced-motion: reduce` está activo, mostrar solo la imagen `poster` estática.
- **Legibilidad garantizada:** Velo cálido sobre el video (`bg-gradient-to-t from-[#1B365D]/75 via-[#1B365D]/30 to-transparent` en hero cinematográfico, o composición luminosa sobre `#FAF8F5` con marco de video lateral).
- **Acciones:** CTA principal (*Necesito oración*) en `#4A6B5D` / `#C88A36` + CTA secundario (*Ver transmisión*) con efecto vidrio `backdrop-blur-md`.

### 5.3 Tarjetas de Recursos y Multimedia con Vista Previa

- **Sin fondo blanco clínico:** Base `#F2EFE9` o `#FAF8F5` con sombra cálida `.shadow-warm` y borde sutil `border-[#1B365D]/8`.
- **Vista previa:** Miniatura `aspect-[16/10]` en `rounded-2xl` con micro-zoom suave (`group-hover:scale-[1.03] transition-transform duration-500`) y badge flotante de formato (`PDF`, `Video`, `Trivia`, `En vivo`).
- **Badges por categoría de edad y ministerio** (usar solo las categorías confirmadas por el ministerio):
  - **General / Toda la iglesia:** `bg-[#EEF3F0] text-[#385448]`
  - **Jóvenes / Adolescentes:** `bg-[#1B365D]/10 text-[#1B365D]`
  - **Niños / Familias:** `bg-[#C88A36]/15 text-[#8A5A19]`
  - **Oración / Intercesión:** `bg-[#4A6B5D]/15 text-[#385448]`
- **Micro-interacción al hover:** `transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)]`.

### 5.4 Reproductor Embebido (`/en-vivo` y `/predicas/[slug]`)

- Contenedor cinematográfico `rounded-3xl overflow-hidden bg-[#1B365D] shadow-warm-lg`.
- Estado **En Vivo**: indicador pulsante sutil en `#C88A36` (*Transmitiendo ahora*).
- Estado **Fuera de horario**: tarjeta acogedora en `#EEF3F0` recordando el horario oficial (*Domingos 9:00 a.m. – 1:00 p.m.*) y acceso directo a prédicas grabadas.
- Respaldo ante bloqueo de iframe (Facebook Live): enlace directo en nueva pestaña con estilo cálido y sin errores técnicos visibles.

### 5.5 Lector Bíblico Limpio (`/recursos/biblia`)

- **Modo lectura serena:** Columna central en `#FAF8F5` con ancho óptimo (`max-w-[65ch]`), tipografía `Lora` (`text-lg leading-[1.9] text-[#1F2421]`) y números de versículo discretos en `#C88A36` / `#525B56`.
- **Panel lateral selector (Libro / Capítulo):** Contenedor orgánico `rounded-3xl bg-[#F2EFE9] p-6` sin bordes grises agresivos.
- **Buscador superior:** Barra flotante `rounded-2xl bg-[#FAF8F5] shadow-warm` con botón `#4A6B5D`.
- **Navegación inferior:** Botones amplios `min-h-11` (*Capítulo anterior* / *Siguiente capítulo*) con transición suave.

### 5.6 Colaboración Voluntaria & Modal Dual (`/colabora`)

- **Tono pastoral:** Siempre enfatizar que la colaboración es voluntaria y transparente.
- **Selector Dual (Pestañas orgánicas `rounded-full bg-[#F2EFE9] p-1.5`):**
  1. **Local (Perú — Yape / Plin):** Muestra el QR oficial desde `siteConfig.donationQrImage` o `<PendingNote />` si sigue en `null`, junto al botón de copiar número si está confirmado.
  2. **Internacional / Transferencia:** Bloques limpios en `#FAF8F5` con datos bancarios (solo cuando el ministerio los provea en `siteConfig`; nunca inventar números) y botón interactivo **Copiar cuenta** (`min-h-11 rounded-xl`) con estado visual `Copiado ✓` en `#4A6B5D`.

---

## 6. Micro-animaciones y Estados de Interfaz

- **Curva de movimiento:** `cubic-bezier(0.22, 1, 0.36, 1)` entre `200ms` y `400ms`.
- **Hover en enlaces y tarjetas:** Elevación sutil `-translate-y-1`, desplazamiento de flecha `group-hover:translate-x-1`, sin rebotes bruscos.
- **Foco visible (`:focus-visible`):** Anillo de 2px con offset (`outline-2 outline-offset-3 outline-[#4A6B5D]`).
- **Estados obligatorios en todo módulo:**
  - `loading`: Skeletons suaves en `#F2EFE9` con pulso lento.
  - `empty`: Ilustración minimalista en `#EEF3F0` + invitación amable a explorar otra sección.
  - `error`: Mensaje humano en tono cálido (sin códigos técnicos) + acción de reintento o contacto por WhatsApp.
  - `pending`: Componente `<PendingNote />` cuando `siteConfig` tenga campos `null`.

---

## 7. Checklist de Validación Visual

Antes de dar por terminada cualquier vista o componente nuevo en el proyecto:

- [ ] ¿El fondo general usa `#FAF8F5` (Lino Cálido) y alterna con `#F2EFE9` o `#EEF3F0` en lugar de `#FFFFFF` clínico?
- [ ] ¿Se usan `Lora` en `h1, h2, h3` y `Plus Jakarta Sans` en cuerpo, botones y navegación?
- [ ] ¿Las tarjetas evitan el patrón plano `bg-white border-gray-200` y usan `rounded-2xl`/`rounded-3xl` con sombras cálidas `rgba(27,54,93,0.12)`?
- [ ] ¿La página alterna ritmos visuales (50/50 superpuesto, bento-grid, tira horizontal o separadores curvos)?
- [ ] ¿Todos los botones e inputs tienen al menos `44×44 px` de área táctil en móvil y estados `hover`, `focus-visible`, `loading`, `empty` y `error`?
- [ ] ¿Se respetó `src/lib/site.ts` sin inventar cuentas, horarios ni testimonios ficticios?
- [ ] ¿`npm run build` y la verificación de TypeScript pasan sin errores?
