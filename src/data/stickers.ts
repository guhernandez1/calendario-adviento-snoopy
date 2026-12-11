import snoopyCuchaLuces from '../assets/stickers/snoopy-cucha-luces.png';
import snoopySantaBolsa from '../assets/stickers/snoopy-santa-bolsa.png';
import snoopyAbrazoWoodstock from '../assets/stickers/snoopy-abrazo-woodstock.png';
import snoopyRegaloRojo from '../assets/stickers/snoopy-regalo-rojo.png';
import snoopyDisfrazArbol from '../assets/stickers/snoopy-disfraz-arbol.png';
import snoopyDecorandoPino from '../assets/stickers/snoopy-decorando-pino.png';
import snoopyCuchaCorona from '../assets/stickers/snoopy-cucha-corona.png';
import snoopyMunecoNieve from '../assets/stickers/snoopy-muneco-nieve.png';
import snoopyCampana from '../assets/stickers/snoopy-campana.png';
import snoopyDuende from '../assets/stickers/snoopy-duende.png';
import snoopyCorona from '../assets/stickers/snoopy-corona.png';
import snoopyRegaloSentado from '../assets/stickers/snoopy-regalo-sentado.png';

export const STICKERS = {
  cuchaLuces: snoopyCuchaLuces,
  santaBolsa: snoopySantaBolsa,
  abrazoWoodstock: snoopyAbrazoWoodstock,
  regaloRojo: snoopyRegaloRojo,
  disfrazArbol: snoopyDisfrazArbol,
  decorandoPino: snoopyDecorandoPino,
  cuchaCorona: snoopyCuchaCorona,
  munecoNieve: snoopyMunecoNieve,
  campana: snoopyCampana,
  duende: snoopyDuende,
  corona: snoopyCorona,
  regaloSentado: snoopyRegaloSentado,
} as const;

export interface MemotestStickerItem {
  id: string;
  label: string;
  src: string;
}

/**
 * 8 parejas (16 cartas, grilla 4x4) para el Memotest Navideño del Día 19.
 * Podés reemplazar cualquiera por una foto personal importándola arriba.
 */
export const MEMOTEST_ITEMS: MemotestStickerItem[] = [
  { id: 'cucha-corona', label: 'Snoopy en su cucha', src: snoopyCuchaCorona },
  { id: 'santa-bolsa', label: 'Snoopy Papá Noel', src: snoopySantaBolsa },
  { id: 'abrazo-woodstock', label: 'Abrazo a Woodstock', src: snoopyAbrazoWoodstock },
  { id: 'regalo-rojo', label: 'Regalo rojo', src: snoopyRegaloRojo },
  { id: 'disfraz-arbol', label: 'Snoopy arbolito', src: snoopyDisfrazArbol },
  { id: 'decorando-pino', label: 'Decorando el pino', src: snoopyDecorandoPino },
  { id: 'muneco-nieve', label: 'Muñeco de nieve', src: snoopyMunecoNieve },
  { id: 'corona', label: 'Corona navideña', src: snoopyCorona },
];
