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
    carouselPause: string;
    carouselPlay: string;
    carouselPrev: string;
    carouselNext: string;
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
    summary: string;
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
        id: 'dropdown' | 'islands' | 'settings' | 'desktop-settings' | 'columns';
        title: string;
        caption: string;
        alt: string;
      }[];
    };
    demos: {
      eyebrow: string;
      title: string;
      subtitle: string;
      zoomHint: string;
      categories: {
        id: 'all' | 'core' | 'productivity' | 'dev';
        label: string;
      }[];
      items: {
        id: string;
        category: 'core' | 'productivity' | 'dev';
        title: string;
        description: string;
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
      homeTitle: 'dhanzs.dev — Hánzs Dániel · Full-Stack Web, Mobile & Native Developer',
      homeDescription:
        'Portfolio and open-source hub of Hánzs Dániel (danielhanzs) — full-stack web, hybrid mobile, and native software developer building end-to-end web apps, mobile apps, backend systems, and COSMIC desktop tools like Orbit.',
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
      carouselPause: 'Pause carousel',
      carouselPlay: 'Play carousel',
      carouselPrev: 'Previous slide',
      carouselNext: 'Next slide',
    },
    nav: {
      projects: 'Projects',
      orbit: 'Orbit',
      about: 'About',
      sponsor: 'Sponsor',
      github: 'GitHub',
    },
    hero: {
      badge: 'Full-Stack Web, Mobile & Native Developer · Open Source',
      titlePrefix: 'Building tactile tools for ',
      titleHighlight: 'modern desktops & the web',
      subtitle:
        "I'm Hánzs Dániel (danielhanzs) — a full-stack web, hybrid mobile, and native software developer building complete digital products from architecture and backend APIs to interactive web frontends, cross-platform mobile apps, Linux desktop software, and production deployment.",
      ctaOrbit: 'Explore Orbit',
      ctaProjects: 'View Projects',
      ctaSponsor: 'Support My Work',
      stats: [
        { label: 'Focus', value: 'Web · Hybrid Mobile · Native' },
        { label: 'Flagship OSS', value: 'Orbit v2.0.1 (COSMIC)' },
        { label: 'Delivery', value: 'Concept → Production' },
      ],
    },
    featured: {
      eyebrow: 'Flagship Open Source Project · v2.0.1',
      title: 'Orbit — Control Center for COSMIC™',
      description:
        'A comprehensive quick settings and control center applet built natively for the COSMIC desktop. Combines system toggles, hardware sliders, pin-to-desktop widget stacks, entrance animations, calendar sync, weather alerts, KDE Connect, and live developer telemetry.',
      highlights: [
        'New in v2.0.1: Desktop widget stacks (Masonry layout editor, Background/Top/Overlay layers)',
        'Quick tiles, automated scenes, card entrance animations & instant search/math',
        'Dropdown, side panel, fullscreen, 1–3 columns, or modular islands',
        'Docker, Systemd, SSH, VMs, Open Ports & AI usage cards (Claude, Codex, Antigravity)',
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
      eyebrow: 'About',
      title: 'Full-stack web, hybrid mobile & native developer — from first sketch to production.',
      summary:
        'I design and engineer end-to-end software across the entire stack: fast, accessible web applications, hybrid mobile apps, reliable backend services, native Linux desktop software, and automated CI/CD & cloud infrastructure. Whether shipping a web platform, a cross-platform mobile app, or an open-source desktop tool, I focus on clean architecture, responsive interfaces, and long-term maintainability.',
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
      badges: ['v2.0.1', 'Rust', 'COSMIC 1.11+', 'Wayland', 'Flatpak', 'GPL-3.0'],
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
            title: 'Live Settings & Animations',
            caption:
              'Configure popup opening modes, card entrance animations (rising, diagonal, bounce), sounds, spacing, and profiles.',
            alt: "Orbit's settings window: how the popup opens, its animations, and the ways its cards come in",
          },
          {
            id: 'desktop-settings',
            title: 'Desktop Widget Stacks (v2.0.1)',
            caption:
              'Pin cards onto your COSMIC desktop with an interactive drag-and-drop layout editor, Background/Top/Overlay layers, and click-through.',
            alt: "Orbit's desktop widget stack settings: interactive layout editor, overlap layers, spacing, and Desktop-only toggles",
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
      demos: {
        eyebrow: 'Live Card Animations · v2.0.1',
        title: 'See Every Card in Motion',
        subtitle:
          'Interactive animated WebP captures straight from Orbit on COSMIC. Filter by category or click any card to inspect full-size.',
        zoomHint: 'Inspect animation',
        categories: [
          { id: 'all', label: 'All Cards (16)' },
          { id: 'core', label: 'Core & Media' },
          { id: 'productivity', label: 'Productivity' },
          { id: 'dev', label: 'Dev & System' },
        ],
        items: [
          {
            id: 'controls',
            category: 'core',
            title: 'Quick Tiles & Sliders',
            description: 'Tile ripple waves, hardware sliders, and expandable sub-pages.',
            alt: 'Animated demo of Orbit quick tiles, ripple waves, sliders, and sub-pages',
          },
          {
            id: 'island',
            category: 'core',
            title: 'Dynamic Island',
            description: 'Live media playback controls, artwork, audio switch & next meeting.',
            alt: 'Animated demo of Orbit dynamic island media controls and upcoming meeting',
          },
          {
            id: 'audio',
            category: 'core',
            title: 'Sound & Mixer',
            description: 'Audio outputs, inputs, and per-application volume sliders.',
            alt: 'Animated demo of Orbit sound outputs, inputs, and per-app mixer sliders',
          },
          {
            id: 'notifications',
            category: 'core',
            title: 'Notifications',
            description: 'Persistent grouped notification history, snooze & inline actions.',
            alt: 'Animated demo of Orbit grouped notification center with snooze and actions',
          },
          {
            id: 'phone',
            category: 'core',
            title: 'Phone (KDE Connect)',
            description: 'Live phone battery level, ring/ping button & clipboard share.',
            alt: 'Animated demo of Orbit KDE Connect phone battery and ping controls',
          },
          {
            id: 'calendar',
            category: 'productivity',
            title: 'Calendar & Sky',
            description: 'Seasonal sky backdrop, expanding month grid, holidays & agenda.',
            alt: 'Animated demo of Orbit calendar card with seasonal sky and synced agenda',
          },
          {
            id: 'weather',
            category: 'productivity',
            title: 'Weather & Air Quality',
            description: 'Animated sky conditions, hourly bars, pollen & rain alerts.',
            alt: 'Animated demo of Orbit weather card with sky animations and forecast bars',
          },
          {
            id: 'tasks',
            category: 'productivity',
            title: 'Tasks & Checklists',
            description: 'Check-off animations synced with Evolution Data Server task lists.',
            alt: 'Animated demo of Orbit tasks card with check-off animations',
          },
          {
            id: 'clocks',
            category: 'productivity',
            title: 'Clocks, Timers & Alarms',
            description: 'World clocks, live named timers, and recurring alarm switches.',
            alt: 'Animated demo of Orbit world clocks, live timers, and alarms',
          },
          {
            id: 'notes',
            category: 'productivity',
            title: 'Quick Note',
            description: 'Always-saved scratchpad with interactive markdown checklists.',
            alt: 'Animated demo of Orbit quick note scratchpad and checklists',
          },
          {
            id: 'system',
            category: 'dev',
            title: 'System Monitor',
            description: 'Live CPU & network curves, GPU sensors, temperatures & disks.',
            alt: 'Animated demo of Orbit system monitor with live CPU, network, and GPU graphs',
          },
          {
            id: 'usage',
            category: 'dev',
            title: 'AI Assistant Usage',
            description: 'Session & weekly meters, pace marker & 24h curve (Claude, Codex, Antigravity).',
            alt: 'Animated demo of Orbit AI assistant usage meters and 24-hour curve',
          },
          {
            id: 'docker',
            category: 'dev',
            title: 'Docker Compose',
            description: 'Running Compose stacks and one-click container start/stop controls.',
            alt: 'Animated demo of Orbit Docker Compose stack management card',
          },
          {
            id: 'services',
            category: 'dev',
            title: 'systemd Services',
            description: 'Live unit status, start/stop/restart actions & quick log preview.',
            alt: 'Animated demo of Orbit systemd services status and controls',
          },
          {
            id: 'ssh',
            category: 'dev',
            title: 'SSH Hosts',
            description: 'Saved SSH hosts with one-click terminal session launch.',
            alt: 'Animated demo of Orbit SSH hosts quick launcher card',
          },
          {
            id: 'ports',
            category: 'dev',
            title: 'Open Ports',
            description: 'Listening TCP/UDP sockets and owning processes in real time.',
            alt: 'Animated demo of Orbit open ports and process inspector card',
          },
        ],
      },
      features: {
        eyebrow: 'Capabilities',
        title: 'Everything on Your Panel & Desktop, Without Clutter',
        subtitle:
          'Designed to match COSMIC natively while giving power users deep control over hardware, desktop widgets, schedules, and dev environments.',
        cards: [
          {
            tag: 'New in v2.0.1 · Desktop Widgets',
            title: 'Pin-to-Desktop Masonry Stacks & Layout Editor',
            description:
              'Pin any built-in or script card directly onto your COSMIC desktop via Settings → Desktop or cosmic-ext-applet-orbit --widgets --edit.',
            bullets: [
              'GPU-rendered drag-and-drop Layout Editor with edge & neighbor snapping and width resizing',
              'Choose Background, Top, or Overlay layers with optional Click-through behavior',
              'Set cards to Desktop only or Desktop + Popup while panel popup always stays reachable above',
            ],
          },
          {
            tag: 'Panel, Animations & Search',
            title: 'Entrance Animations, Smart Indicators & Sliders',
            description:
              'Customize how cards enter (rising, side, diagonal, staggered columns, bounce) alongside panel indicators and instant search.',
            bullets: [
              'Scroll the panel button for volume, middle-click to mute; transient icons never shift pinned ones',
              'Type anywhere in the popup to filter tiles/cards or evaluate math & unit conversions ("5 km mi")',
              'Sliders for audio, screen brightness, ddcutil external monitors & keyboard backlight',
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
          { label: 'Latest Release', value: 'v2.0.1' },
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
        'Full-stack web, hybrid mobile, and native Linux desktop software engineering.',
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
      homeTitle: 'dhanzs.dev — Hánzs Dániel · Full-Stack Web, Mobil & Natív Fejlesztő',
      homeDescription:
        'Hánzs Dániel (danielhanzs) portfóliója és open-source központja — full-stack web-, hibrid mobil- és natív szoftverfejlesztő, webalkalmazások, mobilappok, backend rendszerek és az Orbit COSMIC applet alkotója.',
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
      carouselPause: 'Körhinta szüneteltetése',
      carouselPlay: 'Körhinta indítása',
      carouselPrev: 'Előző nézet',
      carouselNext: 'Következő nézet',
    },
    nav: {
      projects: 'Projektek',
      orbit: 'Orbit',
      about: 'Rólam',
      sponsor: 'Támogatás',
      github: 'GitHub',
    },
    hero: {
      badge: 'Full-Stack Web, Mobil & Natív Fejlesztő · Open Source',
      titlePrefix: 'Reszponzív eszközök ',
      titleHighlight: 'modern asztalra és webre',
      subtitle:
        'Hánzs Dániel (danielhanzs) vagyok — full-stack web-, hibrid mobil- és natív szoftverfejlesztő, aki a rendszertervezéstől és backendtől az interaktív webes felületeken, hibrid mobilalkalmazásokon és Linuxos asztali szoftvereken át a teljes éles üzemeltetésig épít kész termékeket.',
      ctaOrbit: 'Orbit megismerése',
      ctaProjects: 'Projektek',
      ctaSponsor: 'Támogass',
      stats: [
        { label: 'Fókusz', value: 'Web · Hibrid Mobil · Natív' },
        { label: 'Kiemelt OSS', value: 'Orbit v2.0.1 (COSMIC)' },
        { label: 'Szemlélet', value: 'Ötlettől az éles üzemig' },
      ],
    },
    featured: {
      eyebrow: 'Kiemelt Open Source Projekt · v2.0.1',
      title: 'Orbit — Vezérlőközpont COSMIC™-hoz',
      description:
        'Teljes értékű gyorsbeállítási és vezérlőközpont applet natívan a COSMIC asztali környezethez. Egyesíti a gyorskapcsolókat, csúszkákat, asztalra rögzíthető widget stackeket, belépő animációkat, a naptárat, az időjárást, a KDE Connectet és a fejlesztői telemetriát.',
      highlights: [
        'v2.0.1 újdonság: Asztali widget stackek (GPU Layout Editor, Background/Top/Overlay rétegek)',
        'Gyors-csempék, automatikus profilok (Scenes), kártya-animációk és beépített számológép',
        'Legördülő, oldalsó panel, teljes képernyő, 1–3 oszlop vagy lebegő szigetek',
        'Docker, Systemd, SSH, VM-ek, nyitott portok és AI limit-kártyák (Claude, Codex, Antigravity)',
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
      eyebrow: 'Rólam',
      title: 'Full-stack web-, hibrid mobil- és natív fejlesztő — az első vázlattól az éles üzemig.',
      summary:
        'Teljes életciklusú szoftvereket tervezek és fejlesztek a teljes stacken: gyors, akadálymentes webalkalmazásokat, hibrid mobilappokat, stabil backend rendszereket, natív Linux asztali szoftvereket, valamint automatizált CI/CD és felhős infrastruktúrát. Legyen szó webes platformról, cross-platform mobilalkalmazásról vagy nyílt forráskódú asztali eszközről, a tiszta architektúra, a reszponzív felület és a hosszú távú karbantarthatóság a legfontosabb.',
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
      badges: ['v2.0.1', 'Rust', 'COSMIC 1.11+', 'Wayland', 'Flatpak', 'GPL-3.0'],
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
            title: 'Élő Beállítások & Animációk',
            caption:
              'Megnyitási mód, kártya-belépő animációk (felemelkedő, átlós, pattanó), hangok, térközök és exportálható profilok.',
            alt: 'Az Orbit beállításai: megnyitási mód, animációk és kártya-megjelenítési módok',
          },
          {
            id: 'desktop-settings',
            title: 'Asztali Widget Stackek (v2.0.1)',
            caption:
              'Rögzíts kártyákat közvetlenül a COSMIC asztalra drag-and-drop Layout Editorral, Background/Top/Overlay rétegekkel és átkattintással.',
            alt: 'Az Orbit asztali widget stack beállításai: interaktív elrendezés-szerkesztő, átfedési rétegek és Desktop-only kapcsolók',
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
      demos: {
        eyebrow: 'Élő Kártya Animációk · v2.0.1',
        title: 'Minden Kártya Mozgás Közben',
        subtitle:
          'Valódi animált WebP demók közvetlenül a COSMIC alól. Szűrj kategória szerint, vagy kattints bármelyikre a nagyításhoz.',
        zoomHint: 'Animáció nagyítása',
        categories: [
          { id: 'all', label: 'Összes kártya (16)' },
          { id: 'core', label: 'Alap & Média' },
          { id: 'productivity', label: 'Produktivitás' },
          { id: 'dev', label: 'Fejlesztői & Rendszer' },
        ],
        items: [
          {
            id: 'controls',
            category: 'core',
            title: 'Gyors-csempék & Csúszkák',
            description: 'Hullám-effektes csempék, hardvercsúszkák és aloldalak.',
            alt: 'Az Orbit gyors-csempék és csúszkák animált bemutatója',
          },
          {
            id: 'island',
            category: 'core',
            title: 'Dinamikus Sziget',
            description: 'Élő médialejátszó vezérlők, borítókép, kimenetváltó és következő meeting.',
            alt: 'Az Orbit dinamikus sziget médialejátszó animált bemutatója',
          },
          {
            id: 'audio',
            category: 'core',
            title: 'Hang & Keverő',
            description: 'Kimenetek, bemenetek és alkalmazásonkénti hangerő-csúszkák.',
            alt: 'Az Orbit hangkimenetek és app-szintű keverő animált bemutatója',
          },
          {
            id: 'notifications',
            category: 'core',
            title: 'Értesítések',
            description: 'Appok szerint csoportosított előzmények, szundi és beágyazott gombok.',
            alt: 'Az Orbit értesítési központ animált bemutatója',
          },
          {
            id: 'phone',
            category: 'core',
            title: 'Telefon (KDE Connect)',
            description: 'Élő akkumulátor-szint, csörgetés gomb és vágólap-megosztás.',
            alt: 'Az Orbit KDE Connect telefon kártya animált bemutatója',
          },
          {
            id: 'calendar',
            category: 'productivity',
            title: 'Naptár & Égbolt',
            description: 'Évszakos háttér, lenyíló havi nézet, ünnepnapok és napirend.',
            alt: 'Az Orbit naptár kártya animált bemutatója',
          },
          {
            id: 'weather',
            category: 'productivity',
            title: 'Időjárás & Levegőminőség',
            description: 'Animált időjárási körülmények, óránkénti sávok, pollen és esőriasztás.',
            alt: 'Az Orbit időjárás kártya animált bemutatója',
          },
          {
            id: 'tasks',
            category: 'productivity',
            title: 'Feladatok & Listák',
            description: 'Kipipálási animációk Evolution Data Server szinkronnal.',
            alt: 'Az Orbit feladatlista kártya animált bemutatója',
          },
          {
            id: 'clocks',
            category: 'productivity',
            title: 'Órák, Időzítők & Ébresztők',
            description: 'Világórák, élő nevesített időzítők és ismétlődő ébresztők.',
            alt: 'Az Orbit órák és időzítők kártya animált bemutatója',
          },
          {
            id: 'notes',
            category: 'productivity',
            title: 'Gyorsjegyzet',
            description: 'Automatikusan mentett jegyzettömb interaktív markdown listákkal.',
            alt: 'Az Orbit gyorsjegyzet kártya animált bemutatója',
          },
          {
            id: 'system',
            category: 'dev',
            title: 'Rendszermonitor',
            description: 'Élő CPU- és hálózati görbék, GPU szenzorok, hőmérsékletek és lemezek.',
            alt: 'Az Orbit rendszermonitor kártya animált bemutatója',
          },
          {
            id: 'usage',
            category: 'dev',
            title: 'AI Asszisztens Használat',
            description: 'Munkamenet és heti limitek, tempójelző és 24 órás görbe (Claude, Codex, Antigravity).',
            alt: 'Az Orbit AI asszisztens használati kártya animált bemutatója',
          },
          {
            id: 'docker',
            category: 'dev',
            title: 'Docker Compose',
            description: 'Futó Compose stackek és egykattintásos konténer indítás/leállítás.',
            alt: 'Az Orbit Docker Compose kártya animált bemutatója',
          },
          {
            id: 'services',
            category: 'dev',
            title: 'systemd Szolgáltatások',
            description: 'Élő állapot, start/stop/restart vezérlők és gyors naplónézet.',
            alt: 'Az Orbit systemd szolgáltatáskezelő animált bemutatója',
          },
          {
            id: 'ssh',
            category: 'dev',
            title: 'SSH Hosztok',
            description: 'Mentett SSH célpontok egykattintásos terminál-indítással.',
            alt: 'Az Orbit SSH hosztok kártya animált bemutatója',
          },
          {
            id: 'ports',
            category: 'dev',
            title: 'Nyitott Portok',
            description: 'Figyelő TCP/UDP portok és a hozzájuk tartozó folyamatok élőben.',
            alt: 'Az Orbit nyitott portok kártya animált bemutatója',
          },
        ],
      },
      features: {
        eyebrow: 'Képességek',
        title: 'Minden a panelen és az asztalon, zsúfoltság nélkül',
        subtitle:
          'Natívan illeszkedik a COSMIC dizájnnyelvébe, miközben mély kontrollt ad a hardver, az asztali widgetek, az időbeosztás és a fejlesztői környezet felett.',
        cards: [
          {
            tag: 'v2.0.1 Újdonság · Asztali Widgetek',
            title: 'Asztalra Rögzíthető Stackek & Layout Editor',
            description:
              'Rögzíts bármilyen beépített vagy script kártyát a COSMIC asztalra a Settings → Desktop menüben vagy a cosmic-ext-applet-orbit --widgets --edit paranccsal.',
            bullets: [
              'GPU-gyorsított drag-and-drop Layout Editor szomszéd- és él-igazítással, szélesség-állítással',
              'Választható Background, Top vagy Overlay réteg opcionális átkattintás (Click-through) móddal',
              'Desktop only vagy Desktop + Popup mód — a panel felugró ablaka mindig az asztali stackek fölött marad',
            ],
          },
          {
            tag: 'Panel, Animációk & Keresés',
            title: 'Belépő animációk, okos jelzők és csúszkák',
            description:
              'Testreszabható kártya-animációk (felemelkedő, oldalsó, átlós, oszloponkénti, pattanó) panel-jelzőkkel és azonnali keresővel.',
            bullets: [
              'Görgess a panelgombon a hangerőhöz, középső kattintással némítás — a dinamikus ikonok nem tolják el az állandókat',
              'Gépelj bárhol a felugróban csempék/kártyák kereséséhez vagy mértékegység-átváltáshoz ("5 km mi")',
              'Hang, képernyőfényerő, ddcutil külső monitor és billentyűzet-háttérvilágítás csúszkák',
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
          { label: 'Legújabb kiadás', value: 'v2.0.1' },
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
        'Full-stack web-, hibrid mobil- és natív Linux asztali szoftverfejlesztés.',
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
