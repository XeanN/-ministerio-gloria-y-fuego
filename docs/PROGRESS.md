# PROGRESS — Estado del Proyecto

> Actualizar después de cada sesión de trabajo.

---

## Estado actual
**Fase:** 2 — Backend y módulos implementados; falta conectar servicios y desplegar
**Fecha:** 2026-11-25

---

## ✅ Completado

### Fase 0 — Planificación
- [x] Análisis de 4 referencias (Más Impulso, Casa de Dios, e625, Enlace)
- [x] Definición del concepto: plataforma de ministerio (no web institucional)
- [x] Stack tecnológico definido y justificado
- [x] Identidad visual definida (paleta, tipografía, estilo)
- [x] Arquitectura de información completa (18 páginas públicas + admin)
- [x] Modelo de datos definido (20 tablas en el esquema inicial)
- [x] Roadmap por fases según crecimiento
- [x] Estructura de carpetas creada
- [x] Documento maestro PROJECT.md creado
- [x] Repositorio local inicializado en D:\Aliiatech General\Ministerio-GloriaYFuego

### Fase 1 — MVP Rápido
- [x] Setup Next.js 15.5 + TypeScript + Tailwind v4 + shadcn/ui (button, input, textarea, label)
- [x] Design system: paleta en `src/app/globals.css` (`@theme`), Lora + Inter, tokens shadcn
- [x] Componentes base: Header (menú móvil), Footer, Hero, PageHeader, PendingNote
- [x] Homepage responsive (`src/app/(public)/page.tsx`)
- [x] Página /en-vivo (plugin de Facebook y horario confirmado)
- [x] Página /nosotros (con placeholders)
- [x] Formulario /peticiones (server action + Zod, Neon/Formspree y alternativa a WhatsApp)
- [x] Página /colabora (QR Yape/Plin pendiente)
- [x] Página /contacto (WhatsApp + mapa de Google sin API key)
- [x] SEO básico: metadata por página, Open Graph, Twitter, imagen OG, sitemap.xml, robots.txt
- [x] Pulido de UX/UI para páginas públicas: jerarquía visual, navegación responsive, estados y llamados a la acción
- [x] Logo oficial integrado en navegación, pie de página e inicio
- [x] Dirección y mapa de Google Maps integrados en Contacto y Nosotros
- [x] Texto de privacidad del formulario alineado con el envío mediante Formspree
- [x] Benchmark UX de iglesias de Lima y dirección visual tranquila para distintas edades
- [x] Ruta de bienvenida para familias, sin prometer servicios infantiles aún no confirmados
- [x] Enlaces oficiales a Facebook, Instagram y TikTok en la configuración y el pie de página
- [x] Horario de Facebook Live confirmado: domingos, 9:00 a. m. a 1:00 p. m.
- [x] WhatsApp público de contacto visible en la página Contacto
- [x] Fotos y video local integrados en la portada; video con controles y sin autoplay
- [x] Icono de pestaña reemplazado por el emblema de Gloria y Fuego
- [x] Catálogo de recursos rediseñado con accesos diferenciados a Biblia, familias, enseñanzas y prédicas
- [x] Interfaz de lector bíblico preparada: navegación por libro/capítulo, búsqueda y estado de conexión

### Fase 2 — Backend y CMS
- [x] Esquema Drizzle para autenticación y módulos (20 tablas) + migración inicial generada
- [x] Adaptador Neon y comandos de migración/Drizzle Studio
- [x] Better Auth con registro público apagado y roles admin/editor/intercessor/treasurer
- [x] Verificación de rol en páginas, acciones del servidor y rutas de API
- [x] Panel privado, inicio/cierre de sesión, dashboard y gestión de cuentas del equipo
- [x] Alta, lectura y publicación de enseñanzas, prédicas, recursos, transmisiones, actividades y juegos/trivia
- [x] Bandeja privada de peticiones con asignación y estado
- [x] Registro de colaboraciones voluntarias y gastos, con permisos separados
- [x] Ajustes para el enlace público de Facebook y páginas públicas conectadas a contenido publicado
- [x] Carga de PDF/imágenes a R2 mediante URL firmada, validación y registro en biblioteca
- [x] TypeScript estricto sin errores (`tsc --noEmit`)
- [x] Handoff del formulario a WhatsApp con mensaje prellenado y confirmación manual del usuario
- [ ] Aplicar la migración a Neon y crear la primera cuenta administradora
- [ ] Configurar credenciales de Better Auth, Neon y R2
- [ ] Configurar `API_BIBLE_API_KEY` y `API_BIBLE_BIBLE_ID`; verificar permisos y atribución de RVR1960 antes de publicar el texto
- [ ] Completar contenido e información real del ministerio
- [ ] Validar build y flujo en un entorno con credenciales

### Fase 4C — Directorio de Miembros (`/admin/miembros`)
- [x] Tabla `members` (migración `0002`) y permiso `members:manage` (admin, editor, intercesor; no tesorero)
- [x] Contadores por etapa, cumpleaños del mes y de los próximos 7 días (hora de Lima), búsqueda y filtros
- [x] Formulario de alta/edición, WhatsApp y registro en `audit_logs`
- [x] Botón "Guardar en Miembros" en peticiones y participantes de actividades, sin duplicar (últimos 9 dígitos del teléfono o nombre)

### Fase 4D — Ciclo de vida, finanzas, configuración y estética cálida del panel
- [x] Migración `0003`: `members.active` y `prayer_requests.archived_at`
- [x] Miembros: desactivar/reactivar (equipo), eliminar (solo admin, con confirmación) y filtro activas/inactivas; auditoría sin datos personales
- [x] La insignia "Ya está en Miembros" enlaza a `/admin/miembros?q=…`
- [x] Peticiones: archivar/restaurar (equipo de oración) y eliminar (solo admin, con confirmación); vista de archivadas
- [x] Colaboraciones y Gastos: balance del mes y acumulado (ingresos, egresos, saldo en PEN), filtro `?mes=AAAA-MM` y CSV nativo (`;`, UTF-8 con BOM, protegido contra fórmulas)
- [x] Configuración: Facebook, enlace de transmisión, horarios y cuentas de `/colabora` en `site_settings`; vacío = respaldo de `site.ts`. `/en-vivo` y `/colabora` ya leen estos valores
- [x] Panel con paleta Lino/Arena/Marino/Salvia/Ámbar, Lora en títulos y sombras cálidas
- [x] `tsc`, `lint`, `build` y `cf:build` sin errores; Worker 3,9 MiB gzip
- [x] Footer, Hero, Comunidad y Actividades leen el horario de la configuración (`getPublicSchedule()`, con `site.ts` como respaldo). Una sola consulta por visita gracias a `cache()`; el layout público es dinámico para que el Footer no quede congelado del build
- [x] Textos fijos de horario conectados también en inicio, `/contacto` (lista completa de horarios), `/nosotros`, mensaje para compartir de `/en-vivo`, `FacebookLiveEmbed` y `SermonsArchive` (helpers `formatSchedule` y `formatScheduleStart`)

### Fase 4E — Imágenes directas a R2 en WebP
- [x] Binding `R2` → bucket `ministerio-gloria-fuego` en `wrangler.toml`; tipos en `cloudflare-env.d.ts` (`npm run cf-typegen`)
- [x] Conversión a WebP en el navegador con `<canvas>` (máx. 1600 px, calidad 0.85) en `src/lib/media/to-webp.ts`
- [x] `POST /api/admin/upload`: sesión y permiso por sección, WebP/JPG/PNG/GIF ≤ 5 MB con verificación de firma, `env.R2.put` en `<seccion>/<año>-<mes>/<uuid>.<ext>` y registro en `media`
- [x] `<R2ImageField />` sin URL externa: portada de `/admin/contenido` (crear y editar) y 19 imágenes de secciones públicas en `/admin/configuracion`
- [x] Inicio, Hero, `/nosotros`, `/comunidad`, `/en-vivo` y `/predicas` usan la imagen subida o la actual de `/public/images` como respaldo
- [x] `tsc`, `lint`, `build` y `cf:build` sin errores; Worker 3,76 MiB gzip
- [x] Actividades: imagen subida a R2 (WebP) al crear/editar (migración `0004`, `events.cover_url`) y visible en `/actividades`
- [x] Fechas del panel y de la web con `timeZone: "America/Lima"` (antes 09:00 se veía como 2:00 p. m. porque el servidor corre en UTC)
- [x] Imágenes editables desde el panel: portada propia en Enseñanzas, Prédicas, Recursos y Actividades (migración `0005`: `sermons.cover_url`, `resources.cover_url`); en Configuración, miniatura general de prédicas, portada general y 6 destacados de recursos, y QR de Yape/Plin
- [x] Aviso en el panel tras crear, editar o eliminar (`lib/admin/notice.ts` + `AdminNoticeToast`)
- [x] Menú móvil con scroll propio (bloquea el fondo) y «Leer más» en descripciones largas de actividades
- [x] Revisión responsive en 375 px y 768 px de las 13 páginas públicas: sin desbordes horizontales
- [ ] Configurar `NEXT_PUBLIC_R2_PUBLIC_URL` (variable del Worker y `.env.local`) y habilitar el acceso público del bucket
- [ ] La portada de enseñanzas (`coverUrl`) aún no se muestra en `/ensenanzas`
- [ ] Recursos PDF siguen usando la subida con URL firmada (AWS SDK)

---

## 🔄 En curso
- Conexión de Neon, Better Auth y R2 (requiere credenciales del proyecto)

---

## ⏳ Pendiente

### Fase 1 — MVP Rápido
- [ ] Verificar variables de producción y funciones dinámicas en Cloudflare Workers (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_SITE_URL`; `FORMSPREE_ENDPOINT` solo como alternativa)
- [ ] Dominio propio conectado

### Cómo cargar los datos del ministerio
Los datos de redes, WhatsApp público y horario viven en `src/lib/site.ts`. Queda pendiente agregar el QR oficial de Yape/Plin.

### Información pendiente del ministerio
- [x] Logo oficial (JPG integrado; una versión transparente sería opcional)
- [x] Redes sociales oficiales
- [x] Dirección del local: Av. Samuel Alcázar 348, Rímac 15093, Lima, Perú
- [x] WhatsApp público: +51 946 131 892
- [x] Horario de transmisión: domingos, 9:00 a. m. a 1:00 p. m.
- [x] Primeras fotos reales del ministerio
- [ ] QR de Yape/Plin y materiales adicionales

---

## 🐛 Problemas conocidos
Ninguno aún.

---

## 👀 Observaciones pendientes
- **Formulario de peticiones:** al guardar correctamente, la página muestra “Recibimos tu petición”; después se puede abrir WhatsApp con el texto preparado mediante “Revisar y enviar por WhatsApp”, pero el mensaje solo se envía cuando la persona lo confirma allí. Revisar el texto para que quede clara esta diferencia y no parezca que ya se envió por WhatsApp.
- **Verificación en producción:** probar en la URL de Workers que el botón abre el chat de prueba **+51 969 980 152** y que el mensaje incluye la petición. Confirmar que `WHATSAPP_PRAYER_RECIPIENT` está configurada en Cloudflare; el `.env.local` local no configura el Worker publicado.

## 📝 Decisiones tomadas esta sesión
- La nueva portada de Recursos prioriza accesos claros por propósito y audiencia; los recursos externos se toman como patrones, no se copian textos, diseños ni datos de terceros
- El lector `/recursos/biblia` consume API.Bible desde el servidor, nunca expone la API key al navegador; RVR1960 solo se activa con licencia/ID del proveedor y el aviso de copyright
- Benchmark: Más Impulso Play presenta juegos breves y personalizables; e625 organiza materiales por etapas; Casa de Dios separa maneras de colaborar por ubicación y muestra tutoriales; Enlace destaca video y archivo de mensajes
- Impulso Plus Iglesias no fue accesible durante la revisión automática, así que no se confirma compatibilidad, coste ni ventajas de integrarlo en el panel existente
- Neon es la fuente de datos cuando `DATABASE_URL` está configurada; Formspree queda como alternativa
- Los permisos se verifican en servidor por rol, además de proteger las páginas del panel
- Peticiones de oración y finanzas quedan en módulos con permisos separados
- Los juegos no llevan preguntas inventadas: el equipo debe revisarlas antes de publicarlas
- R2 se reserva para imágenes y PDF; videos usan embeds de YouTube/Facebook
- Falta conectar credenciales y desplegar; no se ejecutaron migraciones contra Neon

---

## 🔜 Próximo trabajo
1. Revisar y mejorar UX/UI del panel administrativo comparándolo con Impulso Plus Iglesias: navegación, dashboard, búsqueda/filtros y gestión de registros. Adaptar solo patrones adecuados al ministerio y conservar la privacidad por roles.
2. Revisar la captura de referencia del CRM de Impulso Plus Iglesias; pedir que se vuelva a adjuntar si no está disponible en la sesión.
3. Usar la web pública de Workers como referencia para revisar rutas y comportamiento desplegado: https://ministerio-gloria-y-fuego.angel-xp-pb.workers.dev/
4. Verificar en producción el acceso a `/admin/ingresar`, la configuración de variables, Neon/migración y carga a R2.
5. Cargar contenido confirmado del ministerio y continuar las pruebas del sitio publicado.
