# Plan de Implementación: Calendario de Adviento Navideño (Snoopy Edition)

## 1. Visión General y Stack Tecnológico
Aplicación web estática (SPA) interactiva estilo **Calendario de Adviento (12 al 24 de diciembre)** diseñada con estética ilustrada/retro inspirada en *Peanuts / Snoopy Navidad*, pensada para desplegarse en **Netlify** sin necesidad de backend.

* **Framework:** React 18 + Vite + TypeScript
* **Estilos y Animaciones:** Tailwind CSS + `canvas-confetti` + Lucide React (solo para íconos auxiliares mínimos)
* **Enrutamiento:** `react-router-dom` (para soportar el sublink del minijuego del día 19 y rutas limpias en Netlify mediante `_redirects`)
* **Persistencia:** `localStorage` (estado de días abiertos) + validación de fecha real con zona horaria de Argentina (`America/Argentina/Buenos_Aires`, UTC-3).

---

## 2. Sistema de Diseño y Estética (Design System)

El objetivo principal es que toda la interfaz parezca una **lámina ilustrada de stickers navideños de Snoopy sobre papel crema vintage**, evitando el aspecto genérico de apps web modernas.

### Paleta de Colores
* **Fondo Principal (Papel Crema Vintage):** `#FDF8EE` (con textura sutil de papel o puntos suaves en CSS)
* **Fondo de Tarjetas / Superficies:** `#FFFDF9`
* **Rojo Navideño Snoopy (Acento principal y cintas):** `#C82828` (Hover: `#A61C1C`)
* **Verde Pino (Acento secundario y guirnaldas):** `#2B6E44`
* **Dorado / Estrella (Detalles y días especiales 18 y 24):** `#E5A93C`
* **Tinta / Bordes estilo cómic:** `#1E1B18` (borde sólido de `2px` o `3px` en tarjetas, botones y modales, imitando el trazo de tinta de los stickers)

### Tipografía (Google Fonts)
* **Títulos y Cintas (Banners):** `'Fredoka'` o `'Patrick Hand'` (estilo manuscrito/ilustrado cálido, bold)
* **Cuerpo y Cartas:** `'Nunito'` o `'Quicksand'` (legible, redondeada y amigable)

### Estilo de Componentes (Efecto Sticker / Cómic)
* **Bordes y Sombras:** Todas las tarjetas de los días y modales deben tener borde oscuro (`border-2 border-[#1E1B18]`), esquinas redondeadas (`rounded-2xl`) y sombra dura desplazamiento sólido (`shadow-[4px_4px_0px_#1E1B18]`), simulando stickers troquelados.
* **Decoración Perimetral y Ambiental:**
  * Header superior con cinta roja ilustrada (`ribbon`) que diga **"CALENDARIO DE ADVIENTO"** y subtítulo **"12 al 24 de Diciembre"**, acompañado de luces navideñas de colores en el borde superior.
  * Stickers PNG con fondo transparente ubicados estratégicamente: Snoopy sobre su cucha iluminada en el hero, Woodstock con gorro navideño en esquinas de modales, guirnaldas de muérdago, bastones de caramelo, copos de nieve suaves cayendo en el fondo (`pointer-events-none`) y badges tipo sello que digan *"Sorpresa del Día"*.
  * **Diferenciación visual para días especiales (18 y 24):** Tarjetas con marco dorado (`#E5A93C`), estrella ilustrada y ligero brillo o tamaño destacado en la grilla.

---

## 3. Arquitectura de Archivos

```text
src/
├── assets/
│   ├── stickers/          # Recortes PNG transparentes de los stickers de Snoopy/Woodstock/luces
│   └── media/             # Fotos personales, meme del mono con flores, video del día 17 (placeholders iniciales)
├── data/
│   └── adventDays.ts      # Configuración centralizada de los 13 días (12 al 24) para edición rápida
├── utils/
│   └── dateUtils.ts       # Lógica de validación de fecha (UTC-3 Argentina) + modo ?preview=true
├── components/
│   ├── HeaderBanner.tsx   # Cinta roja ilustrada + guirnalda de luces navideñas + sticker cucha Snoopy
│   ├── Snowfall.tsx       # Animación sutil de copos de nieve/estrellitas en CSS
│   ├── DayCard.tsx        # Casillero individual con estados: bloqueado, disponible hoy, abierto
│   ├── DayModal.tsx       # Modal estilo carta/sticker donde se revela la sorpresa de cada día
│   ├── CountdownWidget.tsx# Componente especial para el día 23 ("¿Ya es Navidad?" en vivo)
│   └── LockedToast.tsx    # Aviso simpático de Snoopy cuando intenta abrir un día futuro
├── pages/
│   ├── HomeCalendar.tsx   # Vista principal con la grilla de los 13 días (12 al 24)
│   └── MiniGame19.tsx     # Subpágina (/juego-19) para la sorpresa interactiva del 19 de diciembre
├── App.tsx
└── main.tsx
public/
└── _redirects             # Regla "/* /index.html 200" para soporte de rutas en Netlify
```

---

## 4. Estructura de Datos Desacoplada (`src/data/adventDays.ts`)

Crear una interfaz TypeScript clara para que cada día del **12 al 24** sea completamente configurable desde un único array sin modificar componentes:

```typescript
export type DayContentType = 
  | 'photo-letter'   // Día 12 (bienvenida) y Día 15 (foto/imagen tierna)
  | 'voucher'        // Día 13 (vale peli navideña)
  | 'clue-gift'      // Días 14 (mono + flores), 16 (chocolate), 18 (regalo #1), 20 (helado), 22 (medias), 24 (regalo #2)
  | 'video'          // Día 17 (video recopilación)
  | 'minigame-link'  // Día 19 (botón hacia /juego-19)
  | 'song-link'      // Día 21 (tarjeta reproductor + link canción)
  | 'countdown';     // Día 23 (contador en vivo hacia Navidad)

export interface AdventDay {
  day: number;                 // 12 al 24
  title: string;               // Título dentro del modal
  type: DayContentType;
  isSpecial?: boolean;         // true para 18 y 24 (marco dorado y confeti extra)
  stickerAsset: string;        // Ruta al sticker de Snoopy asignado a ese día
  message: string;             // Texto o dedicatoria (placeholder editable)
  mediaUrl?: string;           // Foto, GIF del mono con flores o video (placeholder editable)
  externalLink?: string;       // Link a canción (día 21) o ruta interna '/juego-19' (día 19)
  voucherLabel?: string;       // Texto del cupón/pista destacada
}
```

### Mapeo Preconfigurado de los 13 Casilleros
1. **Día 12 (`photo-letter`):** Foto de bienvenida + mensaje inicial.
2. **Día 13 (`voucher`):** Vale por noche de peli navideña juntos.
3. **Día 14 (`clue-gift`):** Imagen de mono con flores + pista de entrega post-examen.
4. **Día 15 (`photo-letter`):** Foto o ilustración tierna.
5. **Día 16 (`clue-gift`):** Pista misteriosa para desbloquear un chocolate.
6. **Día 17 (`video`):** Reproductor de video corto / recopilación nuestra.
7. **Día 18 (`clue-gift`, `isSpecial: true`):** Regalo físico #1 (tarjeta dorada + confeti).
8. **Día 19 (`minigame-link`):** Invitación + botón que navega a `/juego-19`.
9. **Día 20 (`clue-gift`):** Pista / cupón por 1/4 de helado a la noche.
10. **Día 21 (`song-link`):** Tarjeta estilo reproductor con link a canción especial + dedicatoria.
11. **Día 22 (`clue-gift`):** Pista para entregar medias navideñas.
12. **Día 23 (`countdown`):** Widget interactivo *"¿Ya es Navidad?"* con cuenta regresiva en vivo al 25/12 00:00 hs y botón de festejo.
13. **Día 24 (`clue-gift`, `isSpecial: true`):** Regalo físico #2 de Navidad (tarjeta dorada + confeti festivo).

---

## 5. Lógica Funcional Clave

### A. Control de Fechas y Modo Preview (`src/utils/dateUtils.ts`)
* Obtener la fecha actual tomando la hora local de Argentina (`America/Argentina/Buenos_Aires`, año 2026).
* Un día `N` (entre 12 y 24) está desbloqueado si `mes === 12 && diaActual >= N` (o si ya pasó diciembre).
* **Bypass para testing:** Si la URL contiene `?preview=true` (ej. `https://tusitio.netlify.app/?preview=true`), todos los casilleros del 12 al 24 quedan desbloqueados para poder probar el diseño y contenido completo antes de enviarlo.
* Si hace clic en un casillero bloqueado, mostrar una animación de vibración (`shake`) en la tarjeta y un cartelito ilustrado con Snoopy diciendo: *"¡Todavía no! Volvé el [N] de diciembre para abrir este regalo"*.

### B. Subpágina del Día 19 (`/juego-19`)
* Implementar un **Memotest Navideño (4x3 o 4x4 cartas)** reutilizando los mismos stickers de Snoopy navideño (y espacio para 2 o 3 fotos personales opcionales).
* Al completar todas las parejas, disparar `canvas-confetti`, mostrar un mensaje de victoria tierno y un botón *"Volver al Calendario"* que conserve el estado de progreso.

### C. Preparación de Assets Gráficos (Stickers)
* Recortar individualmente con fondo transparente (`.png` o `.webp`) los distintos Snoopy de las imágenes de referencia (Snoopy con bolsa verde de Santa, Snoopy abrazando a Woodstock, Snoopy con regalo rojo, Snoopy disfrazado de árbol, Snoopy decorando el pino, Snoopy muñeco de nieve, Snoopy en la corona navideña y Snoopy sobre la cucha) y guardarlos en `src/assets/stickers/` para asignarlos uno a uno a las tarjetas y encabezados.

---

## 6. Pasos de Ejecución para Antigravity

1. **Inicializar proyecto:** Crear proyecto Vite + React + TypeScript, configurar Tailwind CSS, `react-router-dom` y `canvas-confetti`, y cargar las fuentes `Fredoka` y `Nunito` en `index.html`.
2. **Estilos globales y tema:** Configurar en `index.css` la paleta crema/rojo/verde/dorado, textura sutil de papel, utilidades de bordes tipo cómic (`sticker-card`) y animaciones (`shake`, caída de nieve suave).
3. **Estructura de datos y fechas:** Implementar `src/utils/dateUtils.ts` (con soporte `?preview=true`) y `src/data/adventDays.ts` con los 13 días pre-cargados con textos y placeholders listos para editar.
4. **Componentes visuales:** Construir `HeaderBanner`, `DayCard`, `DayModal` (soportando todos los tipos de contenido: foto, vale, pista, video, link canción y countdown en vivo del 23) y `LockedToast`.
5. **Minijuego (`/juego-19`):** Crear `MiniGame19.tsx` con el Memotest temático de Snoopy y navegación fluida de vuelta a `/`.
6. **Configuración Netlify:** Agregar `public/_redirects` con `/* /index.html 200` y verificar el build (`npm run build`) sin errores de TypeScript.