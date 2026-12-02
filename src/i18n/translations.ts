export type Lang = 'en' | 'hu';

export const SUPPORTED_LANGS: Lang[] = ['en', 'hu'];

export interface TranslationSchema {
  meta: {
    siteName: string;
    author: string;
    handle: string;
    homeTitle: string;
    homeDescription: string;
    orbitTitle: string;
    orbitDescription: string;
    kollerTitle: string;
    kollerDescription: string;
  };
  a11y: {
    skipToContent: string;
    mainNavLabel: string;
    breadcrumbLabel: string;
    languageSwitcherLabel: string;
    toggleThemeLabel: string;
    switchToLight: string;
    switchToDark: string;
    openMenu: string;
    closeMenu: string;
    externalOpensNewTab: string;
    lightboxLabel: string;
    lightboxClose: string;
    lightboxPrev: string;
    lightboxNext: string;
  };
  nav: {
    projects: string;
    orbit: string;
    about: string;
    sponsor: string;
    github: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    ctaOrbit: string;
    ctaProjects: string;
    ctaSponsor: string;
    stats: {
      label: string;
      value: string;
    }[];
  };
  featured: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: string[];
    internalCta: string;
    externalCta: string;
    githubCta: string;
    imageAlt: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewRepo: string;
    detailsPage: string;
    officialSite: string;
    liveSite: string;
    moreOnGithubTitle: string;
    moreOnGithubDesc: string;
    moreOnGithubCta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    principlesTitle: string;
    principles: {
      title: string;
      desc: string;
    }[];
    stackTitle: string;
    stackCategories: {
      name: string;
      items: string[];
    }[];
  };
  sponsor: {
    eyebrow: string;
    title: string;
    description: string;
    githubSponsorsTitle: string;
    githubSponsorsDesc: string;
    githubSponsorsCta: string;
    kofiTitle: string;
    kofiDesc: string;
    kofiCta: string;
  };
  orbitPage: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    eyebrow: string;
    title: string;
    tagline: string;
    disclaimer: string;
    dedicatedSiteNotice: string;
    primaryWebsiteCta: string;
    githubCta: string;
    sponsorCta: string;
    badges: string[];
    gallery: {
      eyebrow: string;
      title: string;
      subtitle: string;
      zoomHint: string;
      items: {
        id: 'dropdown' | 'islands' | 'settings' | 'columns';
        title: string;
        caption: string;
        alt: string;
      }[];
    };
    features: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cards: {
        tag: string;
        title: string;
        description: string;
        bullets: string[];
      }[];
    };
    install: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cosmicStoreTitle: string;
      cosmicStoreDesc: string;
      cosmicStoreSteps: string[];
      sourceTitle: string;
      sourceDesc: string;
      copyLabel: string;
      copiedLabel: string;
      fullDocsText: string;
      fullDocsCta: string;
    };
    architecture: {
      title: string;
      items: {
        label: string;
        value: string;
      }[];
    };
    supportBanner: {
      title: string;
      description: string;
      websiteCta: string;
      sponsorsCta: string;
      kofiCta: string;
    };
  };
  kollerPage: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    eyebrow: string;
    title: string;
    tagline: string;
    hobbyNotice: string;
    primaryWebsiteCta: string;
    githubCta: string;
    backProjectsCta: string;
    badges: string[];
    imageAlt: string;
    architecture: {
      title: string;
      items: {
        label: string;
        value: string;
      }[];
    };
    highlights: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cards: {
        tag: string;
        title: string;
        description: string;
        bullets: string[];
      }[];
    };
    bottomBanner: {
      title: string;
      description: string;
      websiteCta: string;
      githubCta: string;
    };
  };
  footer: {
    tagline: string;
    builtWith: string;
    linksTitle: string;
    supportTitle: string;
    copyright: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
    exploreOrbit: string;
  };
}

export const translations: Record<Lang, TranslationSchema> = {
  en: {
    meta: {
      siteName: 'dhanzs.dev',
      author: 'Hánzs Dániel',
      handle: 'danielhanzs',
      homeTitle: 'dhanzs.dev — Hánzs Dániel · Open Source Developer',
      homeDescription:
        'Personal portfolio and open-source hub of Hánzs Dániel (danielhanzs). Creator of Orbit for the COSMIC desktop, Linux tooling, Rust, and TypeScript projects.',
      orbitTitle: 'Orbit for COSMIC Desktop — Project Deep Dive · dhanzs.dev',
      orbitDescription:
        'Detailed overview of Orbit (cosmic-ext-applet-orbit): a native Rust quick settings, control center, calendar, weather, and developer applet for the COSMIC desktop.',
      kollerTitle: 'kolleraggregat.hu — Pro Bono Hobby Web Project · dhanzs.dev',
      kollerDescription:
        'Case study of kolleraggregat.hu: a zero-framework static website built free of charge as a hobby project for a Hungarian soundproof power generator rental & electrical service.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      mainNavLabel: 'Primary navigation',
      breadcrumbLabel: 'Breadcrumb',
      languageSwitcherLabel: 'Language switcher',
      toggleThemeLabel: 'Toggle color theme',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      externalOpensNewTab: 'Opens in a new tab',
      lightboxLabel: 'Screenshot viewer',
      lightboxClose: 'Close viewer',
      lightboxPrev: 'Previous screenshot',
      lightboxNext: 'Next screenshot',
    },
    nav: {
      projects: 'Projects',
      orbit: 'Orbit',
      about: 'About',
      sponsor: 'Sponsor',
      github: 'GitHub',
    },
    hero: {
      badge: 'Open Source Developer · Linux & Web',
      titlePrefix: 'Building tactile tools for ',
      titleHighlight: 'modern desktops & the web',
      subtitle:
        "I'm Hánzs Dániel (danielhanzs) — an open-source developer crafting native Rust desktop applets for the COSMIC environment, Flatpak packaging, and TypeScript libraries.",
      ctaOrbit: 'Explore Orbit',
      ctaProjects: 'View Projects',
      ctaSponsor: 'Support My Work',
      stats: [
        { label: 'Flagship Applet', value: 'Orbit (COSMIC)' },
        { label: 'Core Languages', value: 'Rust · TypeScript' },
        { label: 'License Ethos', value: 'Open Source (GPL-3.0)' },
      ],
    },
    featured: {
      eyebrow: 'Flagship Open Source Project',
      title: 'Orbit — Control Center for COSMIC™',
      description:
        'A comprehensive quick settings and control center applet built natively for the COSMIC desktop. Combines system toggles, hardware sliders, calendar sync, weather alerts, KDE Connect, and live developer telemetry in one theme-aware popup.',
      highlights: [
        'Quick tiles, scenes & automated rules (time, camera, meeting, low battery)',
        'Dropdown, side panel, fullscreen, 1–3 columns, or modular islands',
        'Docker, Systemd, SSH, VMs, Open Ports & AI usage cards (Claude, Codex, Antigravity)',
        'Native Rust & libcosmic performance — follows your COSMIC theme automatically',
      ],
      internalCta: 'Read Project Deep Dive',
      externalCta: 'Visit orbit.dhanzs.dev',
      githubCta: 'Source on GitHub',
      imageAlt:
        'Orbit applet popup showing quick setting tiles, volume and brightness sliders, calendar, and weather forecast',
    },
    projects: {
      eyebrow: 'Open Source Catalog',
      title: 'Selected Projects & Repositories',
      subtitle:
        'Tools, desktop extensions, packaging repositories, and developer utilities built in the open.',
      viewRepo: 'GitHub Repo',
      detailsPage: 'Project Details',
      officialSite: 'orbit.dhanzs.dev',
      liveSite: 'Live Site',
      moreOnGithubTitle: 'More experiments on GitHub',
      moreOnGithubDesc:
        'Follow ongoing commits, Flatpak packaging updates, COSMIC community work, and upcoming open-source releases.',
      moreOnGithubCta: 'Explore @danielhanzs',
    },
    about: {
      eyebrow: 'Developer Profile',
      title: 'Craftsmanship across Systems & Web',
      paragraphs: [
        'I build software with a strong focus on ergonomics, keyboard accessibility, and native responsiveness. On Linux, my current focus is the COSMIC desktop ecosystem — turning everyday system controls, developer dashboards, and calm visual polish into fast Rust applets.',
        'On the web side, I design accessible, high-contrast, static-first experiences with TypeScript and modern CSS that feel responsive to the cursor without sacrificing performance or WCAG compliance.',
      ],
      principlesTitle: 'How I Build',
      principles: [
        {
          title: 'Native & Fast',
          desc: 'Low memory footprint, instant startup, and smooth frame pacing in Rust and modern web standards.',
        },
        {
          title: 'Accessible by Default',
          desc: 'Full keyboard control, semantic markup, crisp contrast in both dark and light themes, and reduced-motion respect.',
        },
        {
          title: 'Community First',
          desc: 'Transparent roadmaps, localized interfaces (Fluent / i18n), and reproducible packaging via Flatpak.',
        },
      ],
      stackTitle: 'Core Stack & Ecosystem',
      stackCategories: [
        {
          name: 'Systems & Desktop',
          items: ['Rust', 'COSMIC / libcosmic', 'Wayland', 'Flatpak', 'DBus / Keyring', 'Linux'],
        },
        {
          name: 'Web & Tooling',
          items: ['TypeScript', 'Astro', 'Tailwind CSS', 'HTML5 Canvas', 'Node.js', 'WCAG 2.1 AA'],
        },
      ],
    },
    sponsor: {
      eyebrow: 'Sponsor Hub',
      title: 'Fuel Independent Open Source',
      description:
        'Every hour spent refining Orbit, maintaining Flatpak builds, and publishing open-source tools is community-supported. If my projects save you time on your daily Linux or web workflow, consider backing the work.',
      githubSponsorsTitle: 'GitHub Sponsors',
      githubSponsorsDesc:
        'Recurring monthly backing or one-time sponsorship directly through GitHub with zero platform fees.',
      githubSponsorsCta: 'Sponsor on GitHub',
      kofiTitle: 'Ko-fi',
      kofiDesc:
        'Quick one-off coffee support to keep late-night Rust builds, testing, and new applet cards moving.',
      kofiCta: 'Buy me a coffee on Ko-fi',
    },
    orbitPage: {
      breadcrumbHome: 'dhanzs.dev',
      breadcrumbCurrent: 'Orbit',
      eyebrow: 'Internal Project Showcase',
      title: 'Orbit for COSMIC™ Desktop',
      tagline:
        'Quick settings, sliders, synced calendars, weather radar, notifications, and developer cards unified in one keyboard-friendly panel applet.',
      disclaimer:
        'Unofficial community project — not made or endorsed by System76.',
      dedicatedSiteNotice:
        'Orbit also has its own dedicated official website for docs, changelogs, and user guides at orbit.dhanzs.dev.',
      primaryWebsiteCta: 'Open orbit.dhanzs.dev',
      githubCta: 'View on GitHub',
      sponsorCta: 'Sponsor Orbit',
      badges: ['Rust', 'COSMIC 1.11+', 'Wayland', 'Flatpak', 'GPL-3.0'],
      gallery: {
        eyebrow: 'Visual Tour',
        title: 'Interface & Layout Modes',
        subtitle:
          'Click or press Enter on any screenshot to inspect it in full detail. Arrow keys cycle through views.',
        zoomHint: 'Click to enlarge',
        items: [
          {
            id: 'dropdown',
            title: 'Unified Popup',
            caption:
              'Greeting header, quick setting tiles, hardware sliders, calendar, and weather with air quality.',
            alt: "Orbit's unified popup: greeting, tiles and sliders, calendar, and weather with air quality and time to sunset",
          },
          {
            id: 'islands',
            title: 'Modular Islands',
            caption:
              'Render cards as separate floating islands: quick settings, calendar, AI usage, world clocks, and timers.',
            alt: "Orbit's cards as separate islands: quick settings, calendar, AI usage, world clocks, timers and alarms",
          },
          {
            id: 'settings',
            title: 'Live Settings Window',
            caption:
              'Configure popup layout, animations, sounds, spacing, columns, tiles, and exportable profiles.',
            alt: "Orbit's settings window: popup opening behavior, animations, sounds, spacing, columns and islands",
          },
          {
            id: 'columns',
            title: 'Three-Column Dashboard',
            caption:
              'Scale up to three columns with calendar, weather, clocks, tasks, notes, system temperatures, GPU, disk, and AI usage.',
            alt: 'Orbit in three columns: calendar, weather, clocks, tasks, note, system card with temperatures, GPU and disk, and AI usage',
          },
        ],
      },
      features: {
        eyebrow: 'Capabilities',
        title: 'Everything on Your Panel, Without Clutter',
        subtitle:
          'Designed to match COSMIC natively while giving power users deep control over hardware, schedules, and dev environments.',
        cards: [
          {
            tag: 'Panel & Controls',
            title: 'Smart Panel Indicators & Sliders',
            description:
              'Network, Bluetooth, volume, battery, weather, pomodoro, AI usage, and upcoming meetings right on the panel.',
            bullets: [
              'Scroll over the panel button for volume; middle-click to mute',
              'Sliders for audio, screen brightness, ddcutil external monitors & keyboard backlight',
              'Transient icons anchor before permanent ones so panel icons never jump',
            ],
          },
          {
            tag: 'Quick Tiles & Scenes',
            title: '20+ Tiles & Automated Scenes',
            description:
              'Toggle Wi-Fi, Bluetooth, VPN, power profiles, Do Not Disturb, Game Mode, screen recording, and custom command tiles.',
            bullets: [
              'Scenes combine multiple settings (DND, dark mode, brightness, volume, power mode)',
              'Auto-trigger scenes by schedule, active camera, meeting start, or low battery',
              'Built-in keyring integration for Wi-Fi and VPN passwords',
            ],
          },
          {
            tag: 'Daily Productivity',
            title: 'Calendar, Weather, Notifications & Phone',
            description:
              'Rich interactive cards synced via Evolution Data Server, KDE Connect, and live forecast feeds.',
            bullets: [
              'Calendar with one-click video call Join buttons, week views, and event countdowns',
              'Weather alerts before rain, snow, hail, plus air quality and pollen metrics',
              'Persistent grouped notifications & KDE Connect battery/ringing controls',
            ],
          },
          {
            tag: 'For Developers',
            title: 'Dev Telemetry, AI Usage & Script Cards',
            description:
              'Monitor containers, systemd services, SSH targets, VMs, open ports, and local AI assistant limits in one glance.',
            bullets: [
              'Docker Compose, libvirt VMs, systemd services, SSH & open ports cards',
              'Live AI usage tracking for Claude Code, Codex, and Antigravity',
              'Custom Script Cards render directly from your own shell command output',
            ],
          },
        ],
      },
      install: {
        eyebrow: 'Getting Started',
        title: 'Install & Build from Source',
        subtitle:
          'Available directly in the COSMIC Store or reproducible locally with Rust 1.93+.',
        cosmicStoreTitle: 'Recommended: COSMIC Store (Flatpak)',
        cosmicStoreDesc:
          'Requires COSMIC 1.11 or newer. Optional packages (ddcutil, Docker, libvirt, gamemode, evolution-data-server) unlock extra cards.',
        cosmicStoreSteps: [
          'Open COSMIC Store, search for "Orbit" under Applets, and click Install.',
          'Open COSMIC Settings → Desktop → Panel → Applets → Add applet → Orbit.',
          'Optional shortcut: bind cosmic-ext-applet-orbit --toggle to open from anywhere.',
        ],
        sourceTitle: 'Build from Source',
        sourceDesc: 'Install dependencies on Debian/Ubuntu and run the local installer:',
        copyLabel: 'Copy',
        copiedLabel: 'Copied!',
        fullDocsText:
          'Looking for troubleshooting, translations, or full release documentation?',
        fullDocsCta: 'Continue to orbit.dhanzs.dev',
      },
      architecture: {
        title: 'Technical Footprint',
        items: [
          { label: 'Language', value: 'Rust (1.93+)' },
          { label: 'Toolkit', value: 'COSMIC / libcosmic (Wayland)' },
          { label: 'Localization', value: 'Project Fluent (.ftl)' },
          { label: 'Distribution', value: 'COSMIC Store / Flatpak / Source' },
          { label: 'License', value: 'GNU GPL-3.0' },
          { label: 'Website', value: 'orbit.dhanzs.dev' },
        ],
      },
      supportBanner: {
        title: 'Enjoying Orbit on your COSMIC desktop?',
        description:
          'Visit the official Orbit site for updates, star the repository on GitHub, or help sustain ongoing development.',
        websiteCta: 'orbit.dhanzs.dev',
        sponsorsCta: 'GitHub Sponsors',
        kofiCta: 'Ko-fi',
      },
    },
    kollerPage: {
      breadcrumbHome: 'dhanzs.dev',
      breadcrumbCurrent: 'kolleraggregat.hu',
      eyebrow: 'Free Hobby Project · Web Engineering',
      title: 'kolleraggregat.hu — Power Generator Rental & Electrical Site',
      tagline:
        'A lightweight, zero-framework static website built completely free as a hobby project for a Hungarian soundproof diesel generator rental and electrical installation service (5–200 kVA).',
      hobbyNotice:
        'Built pro bono as a hobby web-engineering project for a real local business in Baranya / Pécs with nationwide dispatch — combining pure static speed with thorough Local SEO.',
      primaryWebsiteCta: 'Visit kolleraggregat.hu',
      githubCta: 'Source on GitHub',
      backProjectsCta: 'All Projects',
      badges: ['HTML5', 'Zero-Framework', 'Local SEO', 'JSON-LD', 'Pro Bono'],
      imageAlt:
        'Soundproof diesel power generator installed outdoors with electrical distribution cabinet and grounding for kolleraggregat.hu',
      architecture: {
        title: 'Technical Footprint',
        items: [
          { label: 'Stack', value: 'Vanilla HTML5, CSS & JS' },
          { label: 'SEO & Schema', value: 'JSON-LD (LocalBusiness + Electrician)' },
          { label: 'Media Strategy', value: 'Responsive srcset (400w–1200w)' },
          { label: 'Icons & PWA', value: 'SVG, ICO, Apple Touch, Manifest' },
          { label: 'Project Model', value: 'Free Hobby / Pro Bono' },
          { label: 'Live URL', value: 'kolleraggregat.hu' },
        ],
      },
      highlights: {
        eyebrow: 'Engineering Highlights',
        title: 'Clean Static Craft Built for Real-World Speed',
        subtitle:
          'Even for a small local service business, treating performance, structured search data, and accessibility seriously makes a measurable difference.',
        cards: [
          {
            tag: 'Performance',
            title: 'Zero-Dependency Static Architecture',
            description:
              'Hand-crafted HTML, CSS, and minimal JavaScript with no bloated runtime frameworks or heavy third-party bundles.',
            bullets: [
              'Instant first paint on mobile field connections across rural job sites',
              'Preloaded hero image with fetchpriority="high" for fast Largest Contentful Paint',
              'Clean .htaccess and .nojekyll configuration for predictable static hosting',
            ],
          },
          {
            tag: 'Local SEO',
            title: 'Rich Schema.org & Geo Metadata',
            description:
              'Structured JSON-LD graph tailored for Hungarian search discovery in Pécs, Baranya county, and nationwide queries.',
            bullets: [
              'Combined WebSite, Electrician, and LocalBusiness Schema.org entities',
              'Explicit geo.region (HU-BA), coordinates, service area, and direct contact links',
              'Canonical, hreflang="hu-HU", sitemap.xml, and robots.txt configured from day one',
            ],
          },
          {
            tag: 'Responsive Media',
            title: 'Multi-Breakpoint Asset Pipeline',
            description:
              'Real equipment photography (Atlas Copco QAS 40, Zordan 80 kVA, 200 kVA units) delivered at exact viewport resolutions.',
            bullets: [
              'Tailored 400w / 480w / 720w / 800w / 1080w / 1200w srcset breakpoints',
              'Open Graph and Twitter Card previews sized cleanly at 1200×670',
              'Semantic alt texts describing field electrical installations accurately',
            ],
          },
          {
            tag: 'Polish & Open Source',
            title: 'Complete Icon Suite & Public Source',
            description:
              'Full cross-platform favicon and web manifest coverage, published openly on GitHub as a reference static site.',
            bullets: [
              'SVG, multi-size PNG (16/32/96px), ICO, Apple Touch Icon, and 192/512px manifest icons',
              'Built pro bono purely out of enthusiasm for clean, useful local web craftsmanship',
              'Full source code available for inspection in danielhanzs/kolleraggregat-hu',
            ],
          },
        ],
      },
      bottomBanner: {
        title: 'Explore the live site or inspect the source code',
        description:
          'Visit kolleraggregat.hu in production or check out the repository on GitHub.',
        websiteCta: 'kolleraggregat.hu',
        githubCta: 'GitHub Repo',
      },
    },
    footer: {
      tagline:
        'Open-source Linux desktop applets, Rust tooling, and interactive TypeScript web engineering.',
      builtWith: 'Built with Astro, Tailwind CSS & accessible motion.',
      linksTitle: 'Navigation',
      supportTitle: 'Connect & Support',
      copyright: '© 2026 Hánzs Dániel (dhanzs.dev). Open-source spirit.',
    },
    notFound: {
      code: '404',
      title: 'Out of Orbit',
      description:
        'The page you are looking for has drifted off course or does not exist.',
      backHome: 'Back to dhanzs.dev',
      exploreOrbit: 'Explore Orbit',
    },
  },
  hu: {
    meta: {
      siteName: 'dhanzs.dev',
      author: 'Hánzs Dániel',
      handle: 'danielhanzs',
      homeTitle: 'dhanzs.dev — Hánzs Dániel · Open Source Fejlesztő',
      homeDescription:
        'Hánzs Dániel (danielhanzs) személyes fejlesztői portfóliója és open-source központja. Az Orbit COSMIC applet, Rust, TypeScript és Linux eszközök alkotója.',
      orbitTitle: 'Orbit a COSMIC asztali környezethez — Részletes bemutató · dhanzs.dev',
      orbitDescription:
        'Az Orbit (cosmic-ext-applet-orbit) részletes bemutatója: natív Rust gyorsbeállítási és vezérlőközpont applet naptárral, időjárással és fejlesztői kártyákkal.',
      kollerTitle: 'kolleraggregat.hu — Ingyenes hobbi webprojekt · dhanzs.dev',
      kollerDescription:
        'A kolleraggregat.hu bemutatója: keretrendszer nélküli, ingyenes hobbi projektként készült statikus weboldal hangszigetelt aggregátor-bérbeadáshoz és villanyszerelői telepítéshez.',
    },
    a11y: {
      skipToContent: 'Ugrás a fő tartalomhoz',
      mainNavLabel: 'Fő navigáció',
      breadcrumbLabel: 'Morzsamenü',
      languageSwitcherLabel: 'Nyelvválasztó',
      toggleThemeLabel: 'Színséma váltása',
      switchToLight: 'Váltás világos témára',
      switchToDark: 'Váltás sötét témára',
      openMenu: 'Navigációs menü megnyitása',
      closeMenu: 'Navigációs menü bezárása',
      externalOpensNewTab: 'Új lapon nyílik meg',
      lightboxLabel: 'Képernyőkép nézegető',
      lightboxClose: 'Nézegető bezárása',
      lightboxPrev: 'Előző képernyőkép',
      lightboxNext: 'Következő képernyőkép',
    },
    nav: {
      projects: 'Projektek',
      orbit: 'Orbit',
      about: 'Rólam',
      sponsor: 'Támogatás',
      github: 'GitHub',
    },
    hero: {
      badge: 'Open Source Fejlesztő · Linux & Web',
      titlePrefix: 'Reszponzív eszközök ',
      titleHighlight: 'modern asztalra és webre',
      subtitle:
        'Hánzs Dániel (danielhanzs) vagyok — open-source fejlesztőként natív Rust asztali appleteket építek a COSMIC környezethez, Flatpak csomagokat tartok karban és TypeScript eszközöket készítek.',
      ctaOrbit: 'Orbit megismerése',
      ctaProjects: 'Projektek',
      ctaSponsor: 'Támogass',
      stats: [
        { label: 'Kiemelt Applet', value: 'Orbit (COSMIC)' },
        { label: 'Fő Nyelvek', value: 'Rust · TypeScript' },
        { label: 'Licenc', value: 'Open Source (GPL-3.0)' },
      ],
    },
    featured: {
      eyebrow: 'Kiemelt Open Source Projekt',
      title: 'Orbit — Vezérlőközpont COSMIC™-hoz',
      description:
        'Teljes értékű gyorsbeállítási és vezérlőközpont applet natívan a COSMIC asztali környezethez. Egyetlen, a témádhoz igazodó felületen egyesíti a gyorskapcsolókat, csúszkákat, a naptárat, az időjárás-riasztásokat, a KDE Connectet és a fejlesztői telemetriát.',
      highlights: [
        'Gyors-csempék, profilok (Scenes) és automatikus szabályok (idő, kamera, meeting, akku)',
        'Legördülő, oldalsó panel, teljes képernyő, 1–3 oszlop vagy lebegő szigetek',
        'Docker, Systemd, SSH, VM-ek, nyitott portok és AI limit-kártyák (Claude, Codex, Antigravity)',
        'Natív Rust & libcosmic sebesség — automatikusan követi a COSMIC témádat',
      ],
      internalCta: 'Részletes belső bemutató',
      externalCta: 'Ugrás: orbit.dhanzs.dev',
      githubCta: 'Forráskód (GitHub)',
      imageAlt:
        'Az Orbit felugró ablaka gyorsbeállítási csempékkel, hangerő- és fényerőcsúszkákkal, naptárral és időjárással',
    },
    projects: {
      eyebrow: 'Open Source Katalógus',
      title: 'Kiemelt Projektek és Repozitóriumok',
      subtitle:
        'Nyílt forráskódú asztali bővítmények, csomagolási repók és fejlesztői segédeszközök.',
      viewRepo: 'GitHub Repó',
      detailsPage: 'Részletes aloldal',
      officialSite: 'orbit.dhanzs.dev',
      liveSite: 'Élő oldal',
      moreOnGithubTitle: 'További munkák GitHubon',
      moreOnGithubDesc:
        'Kövesd az aktív fejlesztéseket, a Flatpak frissítéseket, a COSMIC közösségi projekteket és az új kiadásokat.',
      moreOnGithubCta: '@danielhanzs profilja',
    },
    about: {
      eyebrow: 'Fejlesztői Profil',
      title: 'Minőség rendszer- és webszinten',
      paragraphs: [
        'Olyan szoftvereket építek, ahol az ergonómia, a billentyűzetes elérhetőség és a natív reszponzivitás alapelv. Linuxon jelenleg a COSMIC ökoszisztémára fókuszálok — a mindennapi rendszervezérlőket és fejlesztői műszerfalakat gyors Rust appletekbe sűrítem.',
        'Webes oldalon TypeScripttel és modern CSS-sel olyan akadálymentes, kontrasztos, statikus-első felületeket készítek, amelyek látványosan reagálnak az egérmozgásra a teljesítmény és a WCAG-megfelelés feláldozása nélkül.',
      ],
      principlesTitle: 'Alapelvek',
      principles: [
        {
          title: 'Natív és gyors',
          desc: 'Alacsony erőforrás-igény, azonnali reakció és sima képfrissítés Rustban és modern webes szabványokkal.',
        },
        {
          title: 'Akadálymentesség alapból',
          desc: 'Teljes billentyűzetes navigáció, szemantikus HTML, erős kontraszt sötét és világos módban, valamint csökkentett mozgás támogatás.',
        },
        {
          title: 'Közösségközpontúság',
          desc: 'Nyitott forráskód, többnyelvűsítés (Fluent / i18n) és reprodukálható Flatpak csomagolás.',
        },
      ],
      stackTitle: 'Technológiai Stack',
      stackCategories: [
        {
          name: 'Rendszer & Linux Desktop',
          items: ['Rust', 'COSMIC / libcosmic', 'Wayland', 'Flatpak', 'DBus / Keyring', 'Linux'],
        },
        {
          name: 'Web & Eszköztár',
          items: ['TypeScript', 'Astro', 'Tailwind CSS', 'HTML5 Canvas', 'Node.js', 'WCAG 2.1 AA'],
        },
      ],
    },
    sponsor: {
      eyebrow: 'Támogatói Hub',
      title: 'Támogasd a független open source munkát',
      description:
        'Az Orbit fejlesztése, a Flatpak karbantartása és a nyílt eszközök publikálása a közösség segítségével halad előre. Ha a projektjeim megkönnyítik a mindennapi Linuxos vagy fejlesztői munkádat, egy támogatással nagyban segíted a folytatást.',
      githubSponsorsTitle: 'GitHub Sponsors',
      githubSponsorsDesc:
        'Havi rendszeres vagy egyszeri támogatás közvetlenül a GitHubon keresztül, platformdíj nélkül.',
      githubSponsorsCta: 'Támogatás GitHubon',
      kofiTitle: 'Ko-fi',
      kofiDesc:
        'Gyors egyszeri kávé-támogatás a késő esti Rust buildekhez, teszteléshez és az új kártyák fejlesztéséhez.',
      kofiCta: 'Hívj meg egy kávéra (Ko-fi)',
    },
    orbitPage: {
      breadcrumbHome: 'dhanzs.dev',
      breadcrumbCurrent: 'Orbit',
      eyebrow: 'Belső Projekt Bemutató',
      title: 'Orbit a COSMIC™ Asztali Környezethez',
      tagline:
        'Gyorsbeállítások, csúszkák, szinkronizált naptár, időjárás-radar, értesítések és fejlesztői kártyák egyetlen billentyűzetbarát panel-appletben.',
      disclaimer:
        'Nem hivatalos közösségi projekt — nem a System76 készíti vagy támogatja.',
      dedicatedSiteNotice:
        'Az Orbit saját dedikált weboldallal is rendelkezik a teljes dokumentációhoz és újdonságokhoz az orbit.dhanzs.dev címen.',
      primaryWebsiteCta: 'Megnyitás: orbit.dhanzs.dev',
      githubCta: 'Megtekintés GitHubon',
      sponsorCta: 'Orbit támogatása',
      badges: ['Rust', 'COSMIC 1.11+', 'Wayland', 'Flatpak', 'GPL-3.0'],
      gallery: {
        eyebrow: 'Vizuális Túra',
        title: 'Felületek és Elrendezési Módok',
        subtitle:
          'Kattints bármelyik képernyőképre (vagy nyomj Entert) a teljes méretű nézegetőhöz. A nyílbillentyűkkel lapozhatsz.',
        zoomHint: 'Nagyítás',
        items: [
          {
            id: 'dropdown',
            title: 'Egységes Felugró Ablak',
            caption:
              'Üdvözlő fejléc, gyorsbeállítási csempék, hardvercsúszkák, naptár és időjárás levegőminőséggel.',
            alt: 'Az Orbit egységes felugró ablaka: üdvözlés, csempék, csúszkák, naptár és időjárás levegőminőséggel',
          },
          {
            id: 'islands',
            title: 'Moduláris Szigetek',
            caption:
              'Különálló lebegő kártyaszigetek: gyorsbeállítások, naptár, AI használat, világórák és időzítők.',
            alt: 'Az Orbit kártyái külön szigetekként: gyorsbeállítások, naptár, AI használat, világórák, időzítők és ébresztők',
          },
          {
            id: 'settings',
            title: 'Élő Beállítások Ablak',
            caption:
              'Elrendezés, animációk, hangok, térközök, oszlopok és csempék testreszabása, konfiguráció exportálással.',
            alt: 'Az Orbit beállításai: megnyitási mód, animációk, hangok, térközök, oszlopok és szigetek',
          },
          {
            id: 'columns',
            title: 'Háromoszlopos Műszerfal',
            caption:
              'Akár három oszlopban: naptár, időjárás, órák, feladatok, jegyzet, rendszer-hőmérsékletek, GPU, lemez és AI használat.',
            alt: 'Orbit három oszlopban: naptár, időjárás, órák, feladatok, jegyzet, rendszerkártya hőmérsékletekkel, GPU-val és AI használattal',
          },
        ],
      },
      features: {
        eyebrow: 'Képességek',
        title: 'Minden a panelen, zsúfoltság nélkül',
        subtitle:
          'Natívan illeszkedik a COSMIC dizájnnyelvébe, miközben mély kontrollt ad a hardver, az időbeosztás és a fejlesztői környezet felett.',
        cards: [
          {
            tag: 'Panel & Vezérlők',
            title: 'Okos panel-jelzők és csúszkák',
            description:
              'Hálózat, Bluetooth, hangerő, akkumulátor, időjárás, pomodoro, AI limit és a következő meeting közvetlenül a panelen.',
            bullets: [
              'Görgess a panelgombon a hangerőhöz; középső kattintással némítás',
              'Hang, képernyőfényerő, ddcutil külső monitor és billentyűzet-háttérvilágítás csúszkák',
              'Az időszakos ikonok az állandók előtt jelennek meg, így semmi nem ugrál el',
            ],
          },
          {
            tag: 'Csempék & Profilok',
            title: '20+ Csempe és Automatikus Profilok (Scenes)',
            description:
              'Wi-Fi, Bluetooth, VPN, teljesítménymód, Ne zavarjanak, Game Mode, képernyőfelvétel és saját parancs-csempék.',
            bullets: [
              'A profilok (Scenes) egyszerre több beállítást váltanak (DND, sötét mód, fényerő, hangerő)',
              'Automatikus aktiválás napszak, bekapcsolt kamera, meeting vagy alacsony akku alapján',
              'Beépített kulcstartó-kezelés Wi-Fi és VPN jelszavakhoz',
            ],
          },
          {
            tag: 'Napi Produktivitás',
            title: 'Naptár, Időjárás, Értesítések & Telefon',
            description:
              'Élő kártyák Evolution Data Server szinkronnal, KDE Connecttel és részletes előrejelzéssel.',
            bullets: [
              'Naptár egykattintásos videóhívás Csatlakozás gombbal, heti nézettel és visszaszámlálóval',
              'Figyelmeztetés eső, hó, jégeső előtt, plusz levegőminőség és pollenadatok',
              'Megmaradó, appok szerint csoportosított értesítések és KDE Connect vezérlés',
            ],
          },
          {
            tag: 'Fejlesztőknek',
            title: 'Rendszer-telemetria, AI Használat & Script Kártyák',
            description:
              'Konténerek, systemd szolgáltatások, SSH célpontok, VM-ek, nyitott portok és AI asszisztens limitek egy pillantásra.',
            bullets: [
              'Docker Compose, libvirt VM-ek, systemd szolgáltatások, SSH és nyitott portok',
              'Valós idejű AI használat követés: Claude Code, Codex és Antigravity',
              'Saját Script Kártyák közvetlenül a shell parancsaid kimenetéből',
            ],
          },
        ],
      },
      install: {
        eyebrow: 'Kezdés',
        title: 'Telepítés és Forrásból Fordítás',
        subtitle:
          'Elérhető közvetlenül a COSMIC Store-ból vagy helyben lefordítható Rust 1.93+ környezettel.',
        cosmicStoreTitle: 'Ajánlott: COSMIC Store (Flatpak)',
        cosmicStoreDesc:
          'COSMIC 1.11 vagy újabb verzió szükséges. Opcionális csomagok (ddcutil, Docker, libvirt, gamemode, evolution-data-server) extra funkciókat nyitnak meg.',
        cosmicStoreSteps: [
          'Nyisd meg a COSMIC Store-t, keress rá az "Orbit" névre az Applets alatt, és kattints a Telepítésre.',
          'COSMIC Settings → Desktop → Panel → Applets → Add applet → Orbit.',
          'Opcionális gyorsbillentyű: állítsd be a cosmic-ext-applet-orbit --toggle parancsot.',
        ],
        sourceTitle: 'Fordítás forrásból',
        sourceDesc: 'Telepítsd a függőségeket Debian/Ubuntu alatt, majd futtasd a telepítőt:',
        copyLabel: 'Másolás',
        copiedLabel: 'Másolva!',
        fullDocsText:
          'Hibaelhárítást, fordítási útmutatót vagy teljes dokumentációt keresel?',
        fullDocsCta: 'Tovább az orbit.dhanzs.dev oldalra',
      },
      architecture: {
        title: 'Technikai Adatok',
        items: [
          { label: 'Nyelv', value: 'Rust (1.93+)' },
          { label: 'Környezet', value: 'COSMIC / libcosmic (Wayland)' },
          { label: 'Honosítás', value: 'Project Fluent (.ftl)' },
          { label: 'Terjesztés', value: 'COSMIC Store / Flatpak / Forrás' },
          { label: 'Licenc', value: 'GNU GPL-3.0' },
          { label: 'Hivatalos oldal', value: 'orbit.dhanzs.dev' },
        ],
      },
      supportBanner: {
        title: 'Hasznos az Orbit a COSMIC asztalodon?',
        description:
          'Látogasd meg az Orbit hivatalos weboldalát a frissítésekért, adj csillagot GitHubon, vagy támogasd a folyamatos fejlesztést.',
        websiteCta: 'orbit.dhanzs.dev',
        sponsorsCta: 'GitHub Sponsors',
        kofiCta: 'Ko-fi',
      },
    },
    kollerPage: {
      breadcrumbHome: 'dhanzs.dev',
      breadcrumbCurrent: 'kolleraggregat.hu',
      eyebrow: 'Ingyenes Hobbi Projekt · Webfejlesztés',
      title: 'kolleraggregat.hu — Aggregátor Bérlés & Villanyszerelés',
      tagline:
        'Villámgyors, keretrendszer nélküli statikus weboldal, amelyet teljesen ingyenesen, hobbi projektként készítettem egy magyar hangszigetelt dízel aggregátor-bérbeadással és villamos telepítéssel foglalkozó vállalkozásnak (5–200 kVA).',
      hobbyNotice:
        'Szívességből / pro bono hobbi projektként készült egy valódi Baranya megyei (Pécs és országos kiszállás) vállalkozás számára — a tiszta statikus sebességet alapos lokális SEO-val ötvözve.',
      primaryWebsiteCta: 'Megnyitás: kolleraggregat.hu',
      githubCta: 'Forráskód (GitHub)',
      backProjectsCta: 'Összes projekt',
      badges: ['HTML5', 'Keretrendszer nélkül', 'Lokális SEO', 'JSON-LD', 'Ingyenes Hobbi'],
      imageAlt:
        'Hangszigetelt dízel aggregátor szakszerű kültéri elosztószekrénnyel és földeléssel telepítve a kolleraggregat.hu oldalon',
      architecture: {
        title: 'Technikai Adatok',
        items: [
          { label: 'Technológia', value: 'Tiszta HTML5, CSS & JS' },
          { label: 'SEO & Séma', value: 'JSON-LD (LocalBusiness + Electrician)' },
          { label: 'Képoptimalizálás', value: 'Reszponzív srcset (400w–1200w)' },
          { label: 'Ikonok & PWA', value: 'SVG, ICO, Apple Touch, Manifest' },
          { label: 'Modell', value: 'Ingyenes hobbi projekt' },
          { label: 'Élő oldal', value: 'kolleraggregat.hu' },
        ],
      },
      highlights: {
        eyebrow: 'Fejlesztési Részletek',
        title: 'Tiszta statikus kivitelezés valódi sebességre hangolva',
        subtitle:
          'Egy helyi szolgáltató oldalánál is sokat számít a gyors betöltés, a pontos strukturált keresőadat és a letisztult mobilhasználhatóság.',
        cards: [
          {
            tag: 'Sebesség',
            title: 'Függőségmentes statikus felépítés',
            description:
              'Kézzel írt HTML, CSS és minimális JavaScript felesleges futásidejű keretrendszerek és nehéz külső csomagok nélkül.',
            bullets: [
              'Azonnali első megjelenítés gyengébb mobilnetes terepi körülmények között is',
              'Előtöltött hero kép fetchpriority="high" attribútummal a gyors LCP érdekében',
              'Letisztult .htaccess és .nojekyll konfiguráció a stabil statikus kiszolgáláshoz',
            ],
          },
          {
            tag: 'Lokális SEO',
            title: 'Részletes Schema.org és Geo metaadatok',
            description:
              'Pécsre, Baranya vármegyére és országos keresésekre optimalizált strukturált JSON-LD gráf.',
            bullets: [
              'Kombinált WebSite, Electrician és LocalBusiness Schema.org entitások',
              'Pontos geo.region (HU-BA), koordináták, kiszállási terület és elérhetőségek',
              'Canonical, hreflang="hu-HU", sitemap.xml és robots.txt az első naptól kezdve',
            ],
          },
          {
            tag: 'Reszponzív Média',
            title: 'Többméretű képkezelés és Core Web Vitals',
            description:
              'Valódi munkagépek és telepítések fotói (Atlas Copco QAS 40, Zordan 80 kVA, 200 kVA) a képernyőhöz igazított felbontásban.',
            bullets: [
              'Optimalizált 400w / 480w / 720w / 800w / 1080w / 1200w srcset töréspontok',
              '1200×670 méretű Open Graph és Twitter megosztási előnézeti kártyák',
              'Pontos, szakmai magyar alt leírások minden képen',
            ],
          },
          {
            tag: 'Finomhangolás & Nyílt Kód',
            title: 'Teljes ikoncsomag és publikus forráskód',
            description:
              'Minden platformra kiterjedő favicon és web manifest támogatás, nyíltan elérhető GitHub repóval.',
            bullets: [
              'SVG, többféle PNG (16/32/96px), ICO, Apple Touch Icon és 192/512px manifest ikonok',
              'Önkéntes, ingyenes hobbi munkaként készült a tiszta webfejlesztés öröméért',
              'A teljes forráskód megtekinthető a danielhanzs/kolleraggregat-hu repóban',
            ],
          },
        ],
      },
      bottomBanner: {
        title: 'Nézd meg az élő oldalt vagy a forráskódot',
        description:
          'Látogasd meg a kolleraggregat.hu éles weboldalát, vagy böngéssz bele a GitHub repozitóriumba.',
        websiteCta: 'kolleraggregat.hu',
        githubCta: 'GitHub Repó',
      },
    },
    footer: {
      tagline:
        'Nyílt forráskódú Linux asztali appletek, Rust eszközök és interaktív TypeScript webfejlesztés.',
      builtWith: 'Készült Astro, Tailwind CSS és akadálymentes animációk segítségével.',
      linksTitle: 'Navigáció',
      supportTitle: 'Kapcsolat & Támogatás',
      copyright: '© 2026 Hánzs Dániel (dhanzs.dev). Open-source szellemiségben.',
    },
    notFound: {
      code: '404',
      title: 'Letértél a pályáról',
      description: 'A keresett oldal elmozdult a pályájáról vagy nem létezik.',
      backHome: 'Vissza a dhanzs.dev főoldalra',
      exploreOrbit: 'Orbit megtekintése',
    },
  },
};
