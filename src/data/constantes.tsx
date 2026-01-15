import { JobOffer, NavLink } from './tiposdatos';

export const NAV_LINKS: NavLink[] = [
  { label: 'Buscar Empleo', href: '#' },
  { label: 'Publicar Oferta', href: '#' },
  { label: 'Recursos', href: '#' },
];

export const POPULAR_CATEGORIES = [
  'Entrenador Personal',
  'Profesor Educación Física',
  'Gestión Deportiva',
  'Socorrista'
];

export const JOB_OFFERS: JobOffer[] = [
  {
    id: '1',
    title: 'Coordinador de Gimnasio',
    company: 'Anytime Fitness',
    location: 'Madrid',
    jobType: 'Jornada Completa',
    salary: '24k - 30k €',
    categoryIcon: 'fitness_center',
    categoryColor: 'orange',
    postedAt: 'Hace 2 horas',
  },
  {
    id: '2',
    title: 'Monitor de Natación',
    company: 'Club Natació Barcelona',
    location: 'Barcelona',
    jobType: 'Parcial',
    categoryIcon: 'pool',
    categoryColor: 'blue',
    postedAt: 'Hace 5 horas',
  },
  {
    id: '3',
    title: 'Profesor de Educación Física',
    company: 'Colegio San Agustín',
    location: 'Valencia',
    jobType: 'Presencial',
    salary: '28k - 35k €',
    categoryIcon: 'school',
    categoryColor: 'purple',
    postedAt: 'Hace 1 día',
  },
  {
    id: '4',
    title: 'Readaptador de Lesiones',
    company: 'Clínica FisioSport',
    location: 'Sevilla',
    jobType: 'Certificado Req.',
    categoryIcon: 'monitor_heart',
    categoryColor: 'teal',
    postedAt: 'Hace 2 días',
  },
  {
    id: '5',
    title: 'Entrenador Fútbol Base',
    company: 'Escuela de Fútbol Rayo',
    location: 'Madrid',
    jobType: 'Tardes',
    categoryIcon: 'sports_soccer',
    categoryColor: 'red',
    postedAt: 'Hace 3 días',
  },
  {
    id: '6',
    title: 'Director Técnico Deportivo',
    company: 'Federación Regional',
    location: 'Remoto / Híbrido',
    jobType: 'Full-time',
    salary: '45k+ €',
    categoryIcon: 'star',
    categoryColor: 'primary',
    postedAt: 'Hace 4 horas',
    isFeatured: true,
  }
];
