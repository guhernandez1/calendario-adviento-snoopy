import { STICKERS } from './stickers';
import dia12Foto from '../assets/media/dia-12-bienvenida.jpeg';
import dia13Pelis from '../assets/media/dia-13-pelis-navidad.jpg';
import dia14Mono from '../assets/media/dia-14-mono-papa-noel.jpg';
import dia15Chimuelos from '../assets/media/dia-15-chimuelos.jpg';
import dia16Agenda from '../assets/media/dia-16-agenda.jpg';
import dia24Video from '../assets/media/dia-24-papa-noel.mp4';

export type DayContentType =
  | 'photo-letter'   // Día 12 (bienvenida) y Día 15 (foto/imagen tierna)
  | 'voucher'        // Día 13 (vale peli navideña)
  | 'clue-gift'      // Días 14 (mono + flores), 16 (chocolate), 18 (regalo #1), 20 (helado), 22 (medias), 24 (regalo #2)
  | 'video'          // Día 17 (video recopilación)
  | 'minigame-link'  // Día 19 (botón hacia /juego-19)
  | 'song-link'      // Día 21 (tarjeta reproductor + link canción)
  | 'love-letter'    // Día 17 (sobre interactivo con carta romántica)
  | 'countdown';     // Día 23 (contador en vivo hacia Navidad)

export interface AdventDay {
  day: number;                 // 12 al 24
  title: string;               // Título dentro del modal
  badgeLabel?: string;         // Etiqueta tipo sello opcional
  type: DayContentType;
  isSpecial?: boolean;         // true para 18 y 24 (marco dorado y confeti extra)
  stickerAsset: string;        // Sticker de Snoopy asignado a ese día
  message: string;             // Texto o dedicatoria (editable)
  mediaUrl?: string;           // Foto, GIF o video (editable)
  mediaCaption?: string;       // Pie de foto/media opcional
  externalLink?: string;       // Link a canción (día 21) o ruta interna '/juego-19' / '/historia-22'
  buttonLabel?: string;        // Texto del botón para minijuegos
  isScratchCard?: boolean;     // true para mostrar la imagen estilo rasca y gana
  songTitle?: string;          // Nombre de la canción (día 21)
  songArtist?: string;         // Artista de la canción (día 21)
  voucherLabel?: string;       // Texto del cupón/pista destacada
}

/**
 * CONFIGURACIÓN CENTRALIZADA DE LOS 13 DÍAS (12 AL 24 DE DICIEMBRE)
 * Editá los mensajes, títulos, fotos o links directamente desde este array.
 */
export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 12,
    title: '¡Empieza nuestro Adviento!',
    badgeLabel: 'Bienvenida',
    type: 'photo-letter',
    stickerAsset: STICKERS.abrazoWoodstock,
    mediaUrl: dia12Foto,
    mediaCaption: 'Mi persona favorita en el mundo',
    message:
      '¡Bienvenida a tu Calendario de Adviento navideño! Desde hoy hasta el 24 de diciembre vas a poder abrir una sorpresita nueva cada día que armé con mucho amor y dedicacion para hacer que cada día hasta Navidad tenga un poquito de magia',
  },
  {
    day: 13,
    title: 'Noche de Peli Navideña',
    badgeLabel: 'Vale Especial',
    type: 'voucher',
    stickerAsset: STICKERS.cuchaLuces,
    mediaUrl: dia13Pelis,
    voucherLabel: 'VALE POR 1 NOCHE DE PELI NAVIDEÑA JUNTOS (elegís vos la peli)',
    message:
      'A REVIVIR ESE ESPIRITU NAVIDEÑO CHE, canjealo cuando quieras y ahora te toca a vos pensar',
  },
  {
    day: 14,
    title: 'Sorpresaaaaa',
    badgeLabel: 'Pista Secreta',
    type: 'clue-gift',
    stickerAsset: STICKERS.regaloRojo,
    mediaUrl: dia14Mono,
    voucherLabel: 'PISTA: Cuando salga de rendir, paso por tu casa para darte un regalitooo. (hoy soy papa noel)',
    message:
      'Bueno eso, teneme paciencia que hoy tenes sorpresita',
  },
  {
    day: 15,
    title: '¡Raspá y descubrí la fotito!',
    badgeLabel: 'Rasca y Gana',
    type: 'photo-letter',
    isScratchCard: true,
    stickerAsset: STICKERS.munecoNieve,
    mediaUrl: dia15Chimuelos,
    message:
      'hoy te dejo esta fotito para que la veas y pienses que somos nosotros, te amo mi cuchurrumin',
  },
  {
    day: 16,
    title: 'Tu agenda ideal',
    badgeLabel: 'Recuerdo Especial',
    type: 'photo-letter',
    stickerAsset: STICKERS.duende,
    mediaUrl: dia16Agenda,
    message:
      'Hace exactamente 2 años me decías que estabas buscando una agenda ideal porque era muy importante para vos. 2 años después, vengo a RESOLVER esa decisión tan importante.',
  },
  {
    day: 17,
    title: 'Una carta para vos',
    badgeLabel: 'Carta',
    type: 'love-letter',
    stickerAsset: STICKERS.decorandoPino,
    message:
      'espero que te este gustando este calendario de adviento que hice con amor y tiempo mientras estudiaba y hacia mil cosas, quiero que sepas que te amo y que siempre voy a estar para lo que necesites, me encanta todo lo que vivimos juntos y ya va a llegar el momento en el que seamos mas indpendientes y podamos hacer planes mas cools y distintos a la rutina, tmb quiero que veas lo bueno que tuvo este 2026 como todas las materias que metiste o tu vijae a europa por PRIMERA VEZ. Esperemos que el 2027 sea mejor para los 2, te amo mi duende monita ',
  },
  {
    day: 18,
    title: '¡Medias navideñas haciendo match!',
    badgeLabel: 'Regalito',
    type: 'clue-gift',
    stickerAsset: STICKERS.santaBolsa,
    voucherLabel: 'PISTA: Algo suave, navideño y para usar haciendo match juntos...',
    message:
      'Aunque en diciembre haga calor, unas buenas medias navideñas para usar haciendo match los dos nunca fallan. ¡Hoy se estrenan!',
  },
  {
    day: 19,
    title: '¡Desafío Memotest Navideño!',
    badgeLabel: 'Minijuego',
    type: 'minigame-link',
    stickerAsset: STICKERS.disfrazArbol,
    externalLink: '/juego-19',
    voucherLabel: 'Encontrá todas las parejas navideñas de Snoopy para ganar el premio del día',
    message:
      'Hoy la sorpresa es interactiva: preparé un Memotest temático de Snoopy Navidad especialmente para vos. ¿Te animás a completarlo en la menor cantidad de movimientos posibles?',
  },
  {
    day: 20,
    title: 'Antojo nocturno de helado',
    badgeLabel: 'Cupón Rico',
    type: 'clue-gift',
    stickerAsset: STICKERS.campana,
    voucherLabel: 'VALE POR 1/4 DE HELADO A LA NOCHE · Elegís los sabores vos',
    message:
      'Porque diciembre en Argentina pide helado sí o sí. Esta noche se corta la semana con un buen cuarto de helado de tus gustos favoritos.',
  },
  {
    day: 21,
    title: 'canción navideña',
    badgeLabel: 'Música',
    type: 'song-link',
    stickerAsset: STICKERS.corona,
    externalLink: 'https://open.spotify.com/track/2mvabkN1i2gLnGAPUVdwek',
    message:
      'A seguir alimentando ese espiritu navideño con este temon que tanto me gusta a mi (a vos ni idea)',
  },
  {
    day: 22,
    title: 'A ver qué tanto te acordás de nuestros planes',
    badgeLabel: 'Nivel Intermedio',
    type: 'minigame-link',
    stickerAsset: STICKERS.regaloSentado,
    externalLink: '/historia-22',
    buttonLabel: '¡Ordenar nuestra historia!',
    voucherLabel: 'Nivel Intermedio · Ordená las fotos en orden cronológico (#1 más antiguo al #5 más reciente)',
    message:
      'A ver qué tanto te acordás de nuestros planes (nivel intermedio). Tocá el botón para ordenar nuestras fotos en orden cronológico y descubrir cada fecha.',
  },
  {
    day: 23,
    title: '¿Ya es Navidad?',
    badgeLabel: 'La Víspera',
    type: 'minigame-link',
    stickerAsset: STICKERS.cuchaLuces,
    externalLink: '/vispera-23',
    buttonLabel: '¡Entrar a la Víspera del 23!',
    voucherLabel: 'Cuenta regresiva en vivo + música navideña + minijuego del monito',
    message:
      '¡Falta nada para el regalo final! Entrá a la sala especial de víspera para ver el contador en vivo y jugar al Monkey Runner Navideño.',
  },
  {
    day: 24,
    title: '¡Feliz Navidad!',
    badgeLabel: 'Gran Final',
    type: 'video',
    isSpecial: true,
    stickerAsset: STICKERS.cuchaCorona,
    mediaUrl: dia24Video,
    message: '',
  },
];
