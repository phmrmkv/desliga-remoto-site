import { pt } from './pt';
import { en } from './en';
import { es } from './es';

export const IDIOMAS = ['pt', 'en', 'es'] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const NOMES: Record<Idioma, string> = { pt: 'Português', en: 'English', es: 'Español' };
export const ROTAS: Record<Idioma, string> = { pt: '/', en: '/en/', es: '/es/' };
export const textos: Record<Idioma, typeof pt> = { pt, en, es };
