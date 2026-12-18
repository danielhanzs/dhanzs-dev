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
  ctrlSpaceWebsite: 'https://ctrlspace.dhanzs.dev/',
  ctrlSpaceRepo: 'https://github.com/danielhanzs/cosmic-ext-applet-ctrl-space',
  kollerWebsite: 'https://www.kolleraggregat.hu/',
  kollerRepo: 'https://github.com/danielhanzs/kolleraggregat-hu',
  ctrlSpaceChangelog: 'https://github.com/danielhanzs/cosmic-ext-applet-ctrl-space/blob/main/CHANGELOG.md',
  ctrlSpaceReleases: 'https://github.com/danielhanzs/cosmic-ext-applet-ctrl-space/releases',
} as const;

/** Ctrl Space's latest release, for the structured data. */
export const CTRL_SPACE_RELEASE = { version: '2.4.1', date: '2026-12-18' } as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ctrl-space',
    name: 'cosmic-ext-applet-ctrl-space',
    tagline: {
      en: 'Quick settings & control center applet for COSMIC™',
      hu: 'Gyorsbeállítási és vezérlőközpont applet COSMIC™-hoz',
    },
    description: {
      en: 'Native Rust applet (v2.4.1) unifying quick settings, sliders, a panel you set icon by icon, starter layout Profiles, desktop widget stacks, live open-window previews, Wayland clipboard history, Recent files, Home Assistant, Tailscale, Git/Uptime/Backups, and AI usage cards.',
      hu: 'Natív Rust applet (v2.4.1), amely egyesíti a gyorsbeállításokat, csúszkákat, az ikononként állítható panelt, a kezdő elrendezési Profilokat, az asztali widget stackeket, élő ablak-előnézeteket, Wayland vágólapot, Legutóbbi fájlokat, Home Assistant, Tailscale, Git/Uptime/Mentések és AI használati kártyákat.',
    },
    repoUrl: 'https://github.com/danielhanzs/cosmic-ext-applet-ctrl-space',
    websiteUrl: 'https://ctrlspace.dhanzs.dev/',
    internalPath: '/ctrl-space',
    tags: ['Rust', 'COSMIC', 'Wayland', 'Flatpak', 'Fluent'],
    license: 'GPL-3.0',
    featured: true,
    status: {
      en: 'v2.4.1 · Flagship',
      hu: 'v2.4.1 · Főprojekt',
    },
  },
  {
    id: 'kolleraggregat',
    name: 'kolleraggregat.hu',
    tagline: {
      en: 'Pro bono static website & Local SEO engineering',
      hu: 'Ingyenes hobbi projekt · Webfejlesztés & Lokális SEO',
    },
    description: {
      en: 'Zero-framework, high-speed static website built free of charge as a hobby project for a Hungarian soundproof power generator rental & electrical service (5–200 kVA), featuring rich Schema.org JSON-LD and responsive media.',
      hu: 'Keretrendszer nélküli, villámgyors statikus weboldal, amelyet ingyenes hobbi projektként készítettem egy magyar hangszigetelt aggregátor-bérbeadással és villamos telepítéssel foglalkozó vállalkozásnak (5–200 kVA), teljes lokális SEO-val és JSON-LD sémával.',
    },
    repoUrl: 'https://github.com/danielhanzs/kolleraggregat-hu',
    websiteUrl: 'https://www.kolleraggregat.hu/',
    internalPath: '/kolleraggregat',
    tags: ['HTML5', 'CSS', 'Local SEO', 'JSON-LD', 'Static'],
    status: {
      en: 'Free Hobby Project',
      hu: 'Ingyenes Hobbi Projekt',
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
