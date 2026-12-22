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
export const CTRL_SPACE_RELEASE = { version: '2.4.6', date: '2026-12-21' } as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ctrl-space',
    name: 'cosmic-ext-applet-ctrl-space',
    tagline: {
      en: 'Quick settings & control center for COSMIC™ and Wayland desktops',
      hu: 'Gyorsbeállítási és vezérlőközpont COSMIC™ és Wayland asztalokhoz',
    },
    description: {
      en: 'Native Rust control center (v2.4.6) running as a COSMIC panel applet or standalone on KDE Plasma, Hyprland, Sway, niri, Wayfire, labwc, river, Xfce/LXQt/Budgie Wayland — with quick settings, sliders, desktop widgets, live window previews, Wayland clipboard history, Recent files, Home Assistant, Tailscale, Git/Uptime/Backups, and AI usage cards.',
      hu: 'Natív Rust vezérlőközpont (v2.4.6) COSMIC panel appletként vagy standalone módban KDE Plasma, Hyprland, Sway, niri, Wayfire, labwc, river, Xfce/LXQt/Budgie Wayland alatt — gyorsbeállításokkal, csúszkákkal, asztali widgetekkel, élő ablak-előnézetekkel, Wayland vágólappal, Legutóbbi fájlokkal, Home Assistant, Tailscale, Git/Uptime/Mentések és AI használati kártyákkal.',
    },
    repoUrl: 'https://github.com/danielhanzs/cosmic-ext-applet-ctrl-space',
    websiteUrl: 'https://ctrlspace.dhanzs.dev/',
    internalPath: '/ctrl-space',
    tags: ['Rust', 'COSMIC', 'Wayland', 'KDE', 'Hyprland', 'Sway', 'Flatpak'],
    license: 'GPL-3.0',
    featured: true,
    status: {
      en: 'v2.4.6 · Flagship',
      hu: 'v2.4.6 · Főprojekt',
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
