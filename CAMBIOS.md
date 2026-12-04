# Registro de cambios

## 2026-12-03 · Creacion inicial del portafolio interactivo de Juliana Jimenez

- **Agente:** Antigravity (Gemini)
- **Clasificacion de verificacion:** `nivel_requerido = 3`, `nivel_actual = 2` (registrado en `~/.claude/verificacion/registro.tsv` y propagado a `VERIFICACION.md`, pendiente de confirmacion de Isaac).
- **Que se construyo y por que:**
  - Sitio web interactivo en React 19, TypeScript, Tailwind CSS v4 y Motion (`motion/react`), basado fielmente en la paleta (`#AA1313`, `#990404`, `#FAF8F5`, `#FFFFFF`), tipografia editorial mixta y piezas reales de `~/Downloads/by Juliana Jimenez.pdf`.
  - Se extrajeron y optimizaron a WebP los 29 recursos graficos reales del PDF (incluyendo composicion de retrato recortado con canal alfa `juliana-cutout.webp`, retrato completo en Loyola y las 26 piezas de sus 7 proyectos) junto con las 12 URLs reales embebidas en el PDF.
  - Se incorporaron interacciones de nivel estudio: trama halftone viva en `<canvas>` sensible al cursor con control de pausa accesible (WCAG 2.2.2), portada tipografica cinetica `PoRtfolio`, interruptor bilingue completo `EN / ES`, explorador interactivo de 3 lentes en About Me con contadores animados, mapa de ruta interactivo `Costa Rica · New Orleans · Madrid`, selector de proyectos en modo Editorial o Indice Interactivo, inspector lightbox a pantalla completa con navegacion por teclado y compositor rapido de correo con copia en un clic.
  - Se anadio al pie de pagina el credito discreto de ECG usando el logotipo oficial sin alterar (`public/brand/ecg-logo-una-tinta-crema.svg`) con enlace a `https://equatorcg.com`.
- **Evidencia de verificacion:**
  - `npm run check` (`tsc --noEmit && vite build && node scripts/verificar.mjs`): aprobado (0 errores TS, bundle compilado en 876ms, 30 activos verificados, 0 guiones largos, 1 `<h1>`, logo oficial y enlace de ECG confirmados).
  - Auditoria real en Playwright (`1440x900` y `390x844`, `@2x`, `colorScheme: light` y `dark`): 0 errores de consola, 0 IDs duplicados, 0 anclas rotas, 33/33 imagenes cargadas con `width`, `height` y `alt`, 0 desbordamiento horizontal (`1440/1440` y `390/390`), 4 fuentes Google cargadas (`Alex Brush`, `Caveat`, `Playfair Display`, `Plus Jakarta Sans`), cambio `EN -> ES` confirmado y capturas revisadas visualmente.
- **Estado de despliegue:** Borrador local (no publicado; mantiene `noindex, nofollow` y `robots.txt` de borrador).
- **Pendiente para siguiente paso:** Revision visual de Isaac y Juliana, confirmacion de nivel de verificacion y publicacion cuando decidan dominio (quitar `noindex` al pasar a produccion).

## 2026-12-03 · Rediseño editorial continuo (v2 sin AI slop, sin líneas ni navbar redondeado)

- **Agente:** Antigravity (Gemini)
- **Que se cambio y por que:**
  - Por pedido expreso de Isaac se elimino el estilo de plantilla SaaS / AI slop: fuera el navbar redondeado tipo capsula, fuera las lineas divisorias, fuera los bordes y cajas redondeadas, fuera el formulario de contacto en caja y fuera el mapa cuadriculado.
  - Nuevo navbar plano de borde a borde (`Navbar.tsx`) con transicion transparente sobre rojo a papel crema `#FAF8F5` y enlaces tipograficos limpios con selector `EN / ES`.
  - Portada editorial pura (`Hero.tsx`) centrada en el masthead cinetico `PoRtfolio` sobre trama halftone viva sin botones ni tarjetas encima.
  - Nueva narrativa continua en cuatro actos: Prologo (`AboutSection.tsx`) con retrato recortado a sangre y banda carmesi sin cajas; Capitulo de scrollytelling fijo (`JourneySection.tsx`, reemplazando `PassportSection.tsx`) con fotografia editorial fija que hace crossfade suave entre Costa Rica, Madrid y Nueva Orleans; 7 proyectos como pliegos editoriales de ancho completo con puente narrativo capitulo a capitulo (`ProjectsShowcase.tsx`) y Lightbox de bordes rectos (`LightboxModal.tsx`); Epilogo fiel a la pagina 11 con contacto directo en tipografia limpia (`ContactSection.tsx`) y pie de pagina sin lineas con firma discreta de ECG (`Footer.tsx`).
- **Evidencia de verificacion:**
  - `npm run check`: aprobado (`tsc --noEmit`, `vite build` en 1.09s, `verify:static` con 30 activos, 0 guiones largos, 1 `<h1>`, logo oficial y enlace de ECG confirmados).
  - Playwright (`1440x900` y `390x844`, `@2x`, `light` y `dark`): 0 errores de consola, 0 IDs duplicados, 0 anclas rotas, 36/36 imagenes cargadas sin errores, 0 desbordamiento horizontal, 4 fuentes cargadas, `EN -> ES` confirmado y capturas revisadas visualmente.
- **Estado de despliegue:** Borrador local corriendo en `http://127.0.0.1:4173/`.

## 2026-12-03 · Publicacion en GitHub Pages de Equator Consulting Group

- **Agente:** Antigravity (Gemini)
- **Que se cambio y por que:**
  - Se configuraron rutas relativas (`base: "./"` en `vite.config.ts` y rutas relativas para `images/*`, `brand/*` y `favicon.svg`) para que el sitio funcione tanto en raiz como en subruta de GitHub Pages.
  - Se creo el repositorio publico `Equator-Consulting-Group/juliana-jimenez` con flujo automatizado `.github/workflows/deploy.yml` que corre `npm run check` antes de desplegar en GitHub Pages.
- **Estado de despliegue:** En vivo en `https://equator-consulting-group.github.io/juliana-jimenez/` (`https_enforced: true`, mantiene `noindex, nofollow` mientras sea enlace de entrega directa).
- **Como volver atras:** `git revert` sobre `main` dispara automaticamente un redespliegue limpio, o desactivar GitHub Pages en Settings -> Pages del repositorio `Equator-Consulting-Group/juliana-jimenez`.
- **Pendiente:** Confirmacion de Isaac si desea subir `nivel_actual` a 3 en `~/.claude/verificacion/registro.tsv` ahora que el CI corre en `main`, y quitar `noindex` cuando Juliana quiera que Google lo indexe.

## 2026-12-04 · Pulido movil (retrato anclado al bloque carmesi, filtro en una fila y swipe tactil)

- **Agente:** Antigravity (Gemini)
- **Que se cambio y por que:**
  - En movil (`< lg`), el retrato recortado en `AboutSection.tsx` ahora queda al final de la columna de texto (`order-3 lg:order-2`) para apoyarse a sangre sobre el bloque rojo `#990404` igual que en escritorio, sin borde flotante entre parrafos.
  - La barra de filtros fija en `ProjectsShowcase.tsx` pasa a una sola fila con scroll horizontal limpio (`.no-scrollbar`) en telefono para no ocupar altura innecesaria.
  - El Lightbox (`LightboxModal.tsx`) soporta gesto tactil swipe izquierda/derecha para recorrer las piezas con el pulgar desde el celular.
- **Estado de despliegue:** Enviado a `main` para redespliegue automatico en `https://equator-consulting-group.github.io/juliana-jimenez/`.
