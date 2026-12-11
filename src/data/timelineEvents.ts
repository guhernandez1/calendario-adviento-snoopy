import foto1 from '../assets/media/orden-cronologico/foto-1.jpg';
import foto2 from '../assets/media/orden-cronologico/foto-2.jpg';
import foto3 from '../assets/media/orden-cronologico/foto-3.jpg';
import foto4 from '../assets/media/orden-cronologico/foto-4.jpg';
import foto5 from '../assets/media/orden-cronologico/foto-5.jpg';

export interface TimelineEvent {
  id: string;
  order: number;          // 1 a 5 (el orden cronológico correcto)
  title: string;          // Título neutro para no spoilear el orden
  dateLabel: string;      // Se revela al ganar
  description: string;    // Breve descripción
  imageUrl: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'momento-1',
    order: 1,
    title: 'Nuestro primer beso',
    dateLabel: 'Nuestro primer beso',
    description: 'El día en que empezó todo.',
    imageUrl: foto1,
  },
  {
    id: 'momento-2',
    order: 2,
    title: 'Recuerdo de granate',
    dateLabel: '3 de septiembre de 2024',
    description: 'Te queda pintada',
    imageUrl: foto2,
  },
  {
    id: 'momento-3',
    order: 3,
    title: 'Selfie frente al ascensor',
    dateLabel: '11 de marzo de 2025',
    description: 'Un noniiiiiii',
    imageUrl: foto3,
  },
  {
    id: 'momento-4',
    order: 4,
    title: 'Dedicatoria en la pizarrita',
    dateLabel: '16 de junio de 2025',
    description: '"Guille te amo - Ambi"',
    imageUrl: foto4,
  },
  {
    id: 'momento-5',
    order: 5,
    title: 'donde estamos??? tenes que acordarte',
    dateLabel: '17 de octubre de 2025',
    description: 'Ese dia me pase la verdad',
    imageUrl: foto5,
  },
];
