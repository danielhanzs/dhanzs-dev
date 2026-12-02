import type { Lang } from '../i18n/translations';

export interface ProjectItem {
  id: string;
  name: string;
  tagline: Record<Lang, string>;
  description: Record<Lang, string>;
  repoUrl: string;
  websiteUrl?: string;
  internalPath?: string;
  tags: string[];
  license?: string;
  featured?: boolean;
  status: Record<Lang, string>;
}

export const SOCIAL_LINKS = {
  github: 'https://github.com/danielhanzs',
  githubSponsors: 'https://github.com/sponsors/danielhanzs',
  kofi: 'https://ko-fi.com/danielhanzs',
  orbitWebsite: 'https://orbit.dhanzs.dev/',
  orbitRepo: 'https://github.com/danielhanzs/cosmic-ext-applet-orbit',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'orbit',
    name: 'cosmic-ext-applet-orbit',
    tagline: {
      en: 'Quick settings & control center applet for COSMIC™',
      hu: 'Gyorsbeállítási és vezérlőközpont applet COSMIC™-hoz',
    },
    description: {
      en: 'Native Rust applet unifying system toggles, sliders, synced calendars, weather alerts, KDE Connect, notifications, Docker/SSH/VM monitors, and AI usage cards.',
      hu: 'Natív Rust applet, amely egyesíti a rendszerkapcsolókat, csúszkákat, naptárat, időjárást, KDE Connectet, értesítéseket, Docker/SSH/VM és AI használati kártyákat.',
    },
    repoUrl: 'https://github.com/danielhanzs/cosmic-ext-applet-orbit',
    websiteUrl: 'https://orbit.dhanzs.dev/',
    internalPath: '/orbit',
    tags: ['Rust', 'COSMIC', 'Wayland', 'Flatpak', 'Fluent'],
    license: 'GPL-3.0',
    featured: true,
    status: {
      en: 'Active Flagship',
      hu: 'Aktív Főprojekt',
    },
  },
  {
    id: 'cosmic-flatpak',
    name: 'cosmic-flatpak',
    tagline: {
      en: 'COSMIC Flatpak Repository & Packaging',
      hu: 'COSMIC Flatpak Repozitórium és Csomagolás',
    },
    description: {
      en: 'Community Flatpak repository infrastructure and manifest tooling for distributing COSMIC desktop applets and native extensions cleanly across Linux distributions.',
      hu: 'Közösségi Flatpak repozitórium infrastruktúra és manifest eszközök COSMIC asztali appletek és natív bővítmények disztribúciófüggetlen terjesztéséhez.',
    },
    repoUrl: 'https://github.com/danielhanzs/cosmic-flatpak',
    tags: ['Flatpak', 'COSMIC', 'Linux', 'CI/CD'],
    license: 'GPL-3.0',
    status: {
      en: 'Maintained',
      hu: 'Karbantartott',
    },
  },
  {
    id: 'ts-required-decorator',
    name: 'ts-required-decorator',
    tagline: {
      en: 'TypeScript runtime & metadata validation decorator',
      hu: 'TypeScript futásidejű és metaadat-validációs dekorátor',
    },
    description: {
      en: 'Lightweight TypeScript decorator utility enforcing required property and parameter contracts cleanly with minimal boilerplate.',
      hu: 'Pehelykönnyű TypeScript dekorátor segédeszköz kötelező tulajdonság- és paraméterszerződések tiszta, minimális kódú kikényszerítéséhez.',
    },
    repoUrl: 'https://github.com/danielhanzs/ts-required-decorator',
    tags: ['TypeScript', 'Decorators', 'JavaScript'],
    status: {
      en: 'Open Source',
      hu: 'Nyílt forráskód',
    },
  },
];
