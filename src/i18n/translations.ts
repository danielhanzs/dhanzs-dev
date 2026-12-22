export type Lang = 'en' | 'hu';

export const SUPPORTED_LANGS: Lang[] = ['en', 'hu'];

export interface TranslationSchema {
  meta: {
    siteName: string;
    author: string;
    handle: string;
    homeTitle: string;
    homeDescription: string;
    ctrlSpaceTitle: string;
    ctrlSpaceDescription: string;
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
    ctrlSpace: string;
    about: string;
    sponsor: string;
    github: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    ctaCtrlSpace: string;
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
  ctrlSpacePage: {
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
        id: 'dropdown' | 'islands' | 'settings' | 'desktop-settings' | 'profiles-settings' | 'columns';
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
    whatsNew: {
      eyebrow: string;
      title: string;
      subtitle: string;
      zoomHint: string;
      items: {
        id: 'new-panel-settings' | 'new-icon-popup' | 'new-tasks-tree' | 'new-panel-always';
        title: string;
        description: string;
        alt: string;
      }[];
      moreTitle: string;
      more: string[];
      previousTitle: string;
      previous: string[];
      changelogCta: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: { q: string; a: string }[];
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
  homeFaq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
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
    exploreCtrlSpace: string;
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
        'Portfolio of Hánzs Dániel (danielhanzs): full-stack web, hybrid mobile and native developer, and author of Ctrl Space, the quick settings applet for COSMIC.',
      ctrlSpaceTitle: 'Ctrl Space for COSMIC & Wayland Desktops — Quick Settings (v2.4.6) · dhanzs.dev',
      ctrlSpaceDescription:
        'Ctrl Space (formerly Orbit) is a free, open-source quick settings and control center for COSMIC and standalone Wayland desktops (KDE Plasma, Hyprland, Sway, niri, Wayfire, labwc, river, Xfce/LXQt/Budgie Wayland), written in Rust, opened with Ctrl+Space.',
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
      ctrlSpace: 'Ctrl Space',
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
      ctaCtrlSpace: 'Explore Ctrl Space',
      ctaProjects: 'View Projects',
      ctaSponsor: 'Support My Work',
      stats: [
        { label: 'Focus', value: 'Web · Hybrid Mobile · Native' },
        { label: 'Flagship OSS', value: 'Ctrl Space v2.4.5 (COSMIC)' },
        { label: 'Delivery', value: 'Concept → Production' },
      ],
    },
    featured: {
      eyebrow: 'Flagship Open Source Project · v2.4.6',
      title: 'Ctrl Space — Control Center for COSMIC™ & Wayland',
      description:
        'A comprehensive quick settings, launcher, and control center built natively for COSMIC and running standalone on KDE Plasma, Hyprland, Sway, niri, Wayfire, labwc, river, and Xfce/LXQt/Budgie Wayland. Combines system toggles, hardware sliders, starter layout Profiles, desktop widget stacks, live open windows, Wayland clipboard history, Recent files, Home Assistant, and live developer telemetry.',
      highlights: [
        'v2.4.1: now Ctrl Space, opened with Ctrl+Space from any app; every panel icon set on its own, right-click icon popups, to-dos as a tree',
        'Start Menu launcher search, Open windows live thumbnails (1–5/row), Wayland text/image clipboard & Screen OCR',
        'Desktop widget stacks (Masonry editor, Background/Top/Overlay layers), auto-scenes & entrance animations',
        '25+ cards: Calendar, Weather alerts, Habits, Home Assistant, Tailscale, Git, Uptime, Backups, Docker & AI usage',
      ],
      internalCta: 'Read Project Deep Dive',
      externalCta: 'Visit ctrlspace.dhanzs.dev',
      githubCta: 'Source on GitHub',
      imageAlt:
        'Ctrl Space applet popup showing quick setting tiles, volume and brightness sliders, calendar, and weather forecast',
    },
    projects: {
      eyebrow: 'Open Source Catalog',
      title: 'Selected Projects & Repositories',
      subtitle:
        'Tools, desktop extensions, packaging repositories, and developer utilities built in the open.',
      viewRepo: 'GitHub Repo',
      detailsPage: 'Project Details',
      officialSite: 'ctrlspace.dhanzs.dev',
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
        'Every hour spent refining Ctrl Space, maintaining Flatpak builds, and publishing open-source tools is community-supported. If my projects save you time on your daily Linux or web workflow, consider backing the work.',
      githubSponsorsTitle: 'GitHub Sponsors',
      githubSponsorsDesc:
        'Recurring monthly backing or one-time sponsorship directly through GitHub with zero platform fees.',
      githubSponsorsCta: 'Sponsor on GitHub',
      kofiTitle: 'Ko-fi',
      kofiDesc:
        'Quick one-off coffee support to keep late-night Rust builds, testing, and new applet cards moving.',
      kofiCta: 'Buy me a coffee on Ko-fi',
    },
    ctrlSpacePage: {
      breadcrumbHome: 'dhanzs.dev',
      breadcrumbCurrent: 'Ctrl Space',
      eyebrow: 'Internal Project Showcase',
      title: 'Ctrl Space for COSMIC™ & Wayland Desktops',
      tagline:
        'Quick settings, sliders, synced calendars, weather radar, notifications, and developer cards — native on COSMIC, standalone on KDE Plasma, Hyprland, Sway, niri and other Wayland desktops.',
      disclaimer:
        'Unofficial community project — not made or endorsed by System76.',
      dedicatedSiteNotice:
        'Ctrl Space also has its own dedicated official website for docs, changelogs, and user guides at ctrlspace.dhanzs.dev.',
      primaryWebsiteCta: 'Open ctrlspace.dhanzs.dev',
      githubCta: 'View on GitHub',
      sponsorCta: 'Sponsor Ctrl Space',
      badges: ['v2.4.6', 'Rust', 'COSMIC 1.11+', 'Wayland', 'KDE / Sway / Hyprland / niri', 'Flatpak', 'GPL-3.0'],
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
            alt: "Ctrl Space's unified popup: greeting, tiles and sliders, calendar, and weather with air quality and time to sunset",
          },
          {
            id: 'islands',
            title: 'Modular Islands',
            caption:
              'Render cards as separate floating islands: quick settings, calendar, AI usage, world clocks, and timers.',
            alt: "Ctrl Space's cards as separate islands: quick settings, calendar, AI usage, world clocks, timers and alarms",
          },
          {
            id: 'settings',
            title: 'Popup Settings & Card Picker',
            caption:
              'Card-first Popup settings with live drag-and-drop column preview, categorized filterable card picker, animations, and per-column widths.',
            alt: "Ctrl Space's Popup settings: columns, islands, live drag-and-drop card layout preview and categorized card picker",
          },
          {
            id: 'desktop-settings',
            title: 'Desktop Widget Stacks',
            caption:
              'Pin cards onto your COSMIC desktop with an interactive drag-and-drop layout editor, Background/Top/Overlay layers, categorized card pinning, and switchable widget profiles.',
            alt: "Ctrl Space's Desktop settings: interactive layout editor, Background/Top/Overlay layers, spacing and categorized card pinning",
          },
          {
            id: 'profiles-settings',
            title: 'Starter Layouts & Profiles',
            caption:
              'Four built-in starter layouts (Minimal, Everyday, Focus, Dashboard) plus saved Popup and Desktop profiles with one-click restore.',
            alt: "Ctrl Space's Profiles page: built-in Minimal, Everyday, Focus and Dashboard starter layouts plus saved Popup and Desktop profiles",
          },
          {
            id: 'columns',
            title: 'Three-Column Dashboard',
            caption:
              'Scale up to three columns with independently configurable 1–5 card widths, calendar, weather, clocks, tasks, notes, system telemetry, and AI usage.',
            alt: 'Ctrl Space in three columns: calendar, weather, clocks, tasks, note, system card with temperatures, GPU and disk, and AI usage',
          },
        ],
      },
      demos: {
        eyebrow: 'Live Card Animations · v2.4.5',
        title: 'See Every Card in Motion',
        subtitle:
          '25 interactive animated WebP captures straight from Ctrl Space on COSMIC. Filter by category or click any card to inspect full-size.',
        zoomHint: 'Inspect animation',
        categories: [
          { id: 'all', label: 'All Cards (25)' },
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
            alt: 'Animated demo of Ctrl Space quick tiles, ripple waves, sliders, and sub-pages',
          },
          {
            id: 'island',
            category: 'core',
            title: 'Dynamic Island',
            description: 'Live media playback controls, artwork, audio switch & next meeting.',
            alt: 'Animated demo of Ctrl Space dynamic island media controls and upcoming meeting',
          },
          {
            id: 'windows',
            category: 'core',
            title: 'Open Windows',
            description: 'Live window previews in 1–5 columns per row — click to switch or close.',
            alt: 'Animated demo of Ctrl Space open windows card with live preview thumbnails',
          },
          {
            id: 'audio',
            category: 'core',
            title: 'Sound & Mixer',
            description: 'Audio outputs, inputs, and per-application volume sliders.',
            alt: 'Animated demo of Ctrl Space sound outputs, inputs, and per-app mixer sliders',
          },
          {
            id: 'notifications',
            category: 'core',
            title: 'Notifications',
            description: 'Persistent grouped notification history, snooze & inline actions.',
            alt: 'Animated demo of Ctrl Space grouped notification center with snooze and actions',
          },
          {
            id: 'phone',
            category: 'core',
            title: 'Phone (KDE Connect)',
            description: 'Live phone battery level, ring/ping button & clipboard share.',
            alt: 'Animated demo of Ctrl Space KDE Connect phone battery and ping controls',
          },
          {
            id: 'homeassistant',
            category: 'core',
            title: 'Home Assistant',
            description: 'Local lights, switches, scenes, and sensors controlled over LAN.',
            alt: 'Animated demo of Ctrl Space Home Assistant card controlling lights, switches, and scenes',
          },
          {
            id: 'calendar',
            category: 'productivity',
            title: 'Calendar & Sky',
            description: 'Seasonal sky backdrop, stable 6-week grid, holidays & agenda.',
            alt: 'Animated demo of Ctrl Space calendar card with seasonal sky and synced agenda',
          },
          {
            id: 'weather',
            category: 'productivity',
            title: 'Weather & Air Quality',
            description: 'Animated sky conditions, hourly bars, pollen & rain alerts.',
            alt: 'Animated demo of Ctrl Space weather card with sky animations and forecast bars',
          },
          {
            id: 'clipboard',
            category: 'productivity',
            title: 'Clipboard History',
            description: 'Wayland text & image grid with one-click copy-back, pinning, and search.',
            alt: 'Animated demo of Ctrl Space native Wayland text and image clipboard history card',
          },
          {
            id: 'recentfiles',
            category: 'productivity',
            title: 'Recent Files',
            description: 'Offline quick shelf for recent documents, downloads & screenshots.',
            alt: 'Animated demo of Ctrl Space offline Recent files card',
          },
          {
            id: 'tasks',
            category: 'productivity',
            title: 'Tasks & Checklists',
            description: 'Check-off animations synced with Evolution Data Server task lists.',
            alt: 'Animated demo of Ctrl Space tasks card with check-off animations',
          },
          {
            id: 'habits',
            category: 'productivity',
            title: 'Habits',
            description: 'Daily checkable routines with streaks, 7-day history & quick add.',
            alt: 'Animated demo of Ctrl Space habits tracker card with streaks and 7-day history',
          },
          {
            id: 'clocks',
            category: 'productivity',
            title: 'Clocks, Timers & Alarms',
            description: 'World clocks, live named timers, and recurring alarm switches.',
            alt: 'Animated demo of Ctrl Space world clocks, live timers, and alarms',
          },
          {
            id: 'notes',
            category: 'productivity',
            title: 'Quick Note',
            description: 'Always-saved scratchpad with interactive markdown checklists.',
            alt: 'Animated demo of Ctrl Space quick note scratchpad and checklists',
          },
          {
            id: 'system',
            category: 'dev',
            title: 'System Monitor',
            description: 'Live CPU & network curves, GPU sensors, temperatures & disks.',
            alt: 'Animated demo of Ctrl Space system monitor with live CPU, network, and GPU graphs',
          },
          {
            id: 'usage',
            category: 'dev',
            title: 'AI Assistant Usage',
            description: 'Session & weekly meters, pace marker & 24h curve (Claude, Codex, Antigravity).',
            alt: 'Animated demo of Ctrl Space AI assistant usage meters and 24-hour curve',
          },
          {
            id: 'git',
            category: 'dev',
            title: 'Git Projects',
            description: 'Branches, dirty state, and ahead/behind counts across local repos.',
            alt: 'Animated demo of Ctrl Space Git projects repository monitor card',
          },
          {
            id: 'uptime',
            category: 'dev',
            title: 'Uptime & Ping',
            description: 'HTTP status codes and live latency checks for your servers & sites.',
            alt: 'Animated demo of Ctrl Space Uptime & Ping latency monitor card',
          },
          {
            id: 'backups',
            category: 'dev',
            title: 'Backups & Snapshots',
            description: 'Timeshift, Snapper, and systemd backup timer status at a glance.',
            alt: 'Animated demo of Ctrl Space Backups & snapshots card',
          },
          {
            id: 'tailscale',
            category: 'dev',
            title: 'Tailscale',
            description: 'Tailnet status, peer list, exit node controls, and one-click SSH.',
            alt: 'Animated demo of Ctrl Space Tailscale network and exit node card',
          },
          {
            id: 'docker',
            category: 'dev',
            title: 'Docker Compose',
            description: 'Running Compose stacks and one-click container start/stop controls.',
            alt: 'Animated demo of Ctrl Space Docker Compose stack management card',
          },
          {
            id: 'services',
            category: 'dev',
            title: 'systemd Services',
            description: 'Live unit status, start/stop/restart actions & quick log preview.',
            alt: 'Animated demo of Ctrl Space systemd services status and controls',
          },
          {
            id: 'ssh',
            category: 'dev',
            title: 'SSH Hosts',
            description: 'Saved SSH hosts with one-click terminal session launch.',
            alt: 'Animated demo of Ctrl Space SSH hosts quick launcher card',
          },
          {
            id: 'ports',
            category: 'dev',
            title: 'Open Ports',
            description: 'Listening TCP/UDP sockets and owning processes in real time.',
            alt: 'Animated demo of Ctrl Space open ports and process inspector card',
          },
        ],
      },
      whatsNew: {
        eyebrow: 'What\'s New · v2.4.0 · 17 December 2026',
        title: 'Your Panel, Icon by Icon',
        subtitle: 'Version 2.4.0 lets you decide what stands on the panel one icon at a time, opens each icon\'s own popup on a right click, and turns the tasks card into a drag-and-drop tree.',
        zoomHint: 'Inspect animation',
        items: [
          {
            id: 'new-panel-settings',
            title: 'Every panel icon, set on its own',
            description: 'Off, when active, or always shown — for each indicator and each tile\'s icon, whether or not its card is in use. Drag the icons into order right on the settings preview.',
            alt: 'Animated demo of Ctrl Space\'s panel settings: the clock dragged to the front on the panel preview, notifications and the camera turned off, the microphone set to always show',
          },
          {
            id: 'new-icon-popup',
            title: 'Right-click an icon for just its card',
            description: 'Bluetooth, sound, AI usage, the pomodoro: the one thing you came for, closed by a click outside. On a screenshot, color picker or OCR icon, a right click runs it at once.',
            alt: 'Animated demo of a right click on the headphones, volume, AI usage and pomodoro icons on the COSMIC panel, each opening only its own Ctrl Space page or card',
          },
          {
            id: 'new-tasks-tree',
            title: 'To-dos as a tree',
            description: 'Make groups, drag to-dos into them and under each other, fold a group with a click. Google and Nextcloud task lists show up as groups by themselves.',
            alt: 'Animated demo of the Ctrl Space tasks card: a group created, to-dos dragged into it and nested, a second group, and a group folded',
          },
          {
            id: 'new-panel-always',
            title: 'Always there, faint while idle',
            description: 'An icon set to always show keeps its place and dims while there is nothing to it, so the panel stops shifting as icons come and go.',
            alt: 'Animated demo of the Ctrl Space panel button: icons as they come and go, then with camera, microphone, pomodoro and tiles set to always show, faint while idle',
          },
        ],
        moreTitle: 'Also in 2.4.0',
        more: [
          'The tasks card scrolls after as many rows as you set (3–30) and sorts by due date, newest, oldest or name.',
          'Tile icons can stand on the panel even when the tile is not on the controls card; AI usage can show without its card.',
          'The fullscreen layout keeps clear of a top panel when a dock is present.',
          'A shorter Panel settings page, with what shows on the panel on a page of its own.',
          'All new strings translated into all 76 languages; libcosmic and iced updated.',
        ],
        previousTitle: 'Just before, in 2.3.0 · 14 December 2026',
        previous: [
          'Fullscreen runs on a direct GPU layer-shell surface: it opens faster, and with the Super key it is ready to type in at once.',
          'Fullscreen opens on the monitor the panel is set to.',
          'Volume up to 150% (overamplification) for the output and the microphone, in step with COSMIC Settings.',
          'Search results are walked with all four arrow keys: left and right too, and up and down along the grid.',
          'Typing to search works straight after a click on the panel button; fullscreen drops its dark backdrop for per-card frosting.',
        ],
        changelogCta: 'Full changelog on GitHub',
      },
      faq: {
        eyebrow: 'FAQ',
        title: 'Ctrl Space: Questions and Answers',
        subtitle: 'The short version of what Ctrl Space is, where it runs, and how to get it.',
        items: [
          {
            q: 'What is Ctrl Space?',
            a: 'Ctrl Space (cosmic-ext-applet-ctrl-space) is a free, open-source quick settings and control center applet for the COSMIC desktop on Linux. One popup on the panel holds quick toggles, volume and brightness sliders, a calendar, the weather, notifications, media controls, to-dos and developer cards, and you choose which of them show and in what order.',
          },
          {
            q: 'Was Ctrl Space called Orbit?',
            a: 'Yes. Up to version 2.4 it was called Orbit (cosmic-ext-applet-orbit). Updating keeps your settings and its place on the panel, and Ctrl+Space now opens it from anywhere.',
          },
          {
            q: 'Who makes Ctrl Space?',
            a: 'Ctrl Space is written by Hánzs Dániel (danielhanzs), a full-stack web, hybrid mobile and native developer. It is an unofficial community project: COSMIC is a trademark of System76, and Ctrl Space is not made or endorsed by System76.',
          },
          {
            q: 'Is Ctrl Space free?',
            a: 'Yes. Ctrl Space is free and open source under the GNU GPL-3.0 license, with no account, ads or paid tier. Development is supported through GitHub Sponsors and Ko-fi.',
          },
          {
            q: 'Which desktops and distributions does Ctrl Space run on?',
            a: 'Ctrl Space runs natively as a panel applet on COSMIC 1.11+ and in standalone mode (ctrl-space --standalone) on any Wayland compositor supporting zwlr_layer_shell_v1: KDE Plasma 6 (Wayland), Hyprland, Sway, niri, Wayfire, labwc, river, Xfce 4.20+ Wayland, LXQt 2.x Wayland and Budgie Wayland. Packages cover .deb, .rpm, AUR, Nix, tarball and AppImage. GNOME (Mutter), Pantheon and X11-only sessions are not supported.',
          },
          {
            q: 'How do I install Ctrl Space?',
            a: 'Open the COSMIC Store, search for Ctrl Space under Applets and click Install, then add it in COSMIC Settings → Desktop → Panel → Applets → Add applet → Ctrl Space. It can also be built from source with Rust 1.93 or newer by running ./install.sh in the repository.',
          },
          {
            q: 'What is new in Ctrl Space 2.4.0?',
            a: 'Released on 17 December 2026, version 2.4.0 adds per-icon panel visibility (off, when active, always shown) with drag-to-order on the settings preview, a right-click popup for each panel icon, to-dos in groups and as a drag-and-drop tree with task lists as groups, a scrollable and sortable tasks card, and a fix for the fullscreen layout with a top panel and a dock.',
          },
          {
            q: 'What does Ctrl Space send over the internet?',
            a: 'Only the weather goes online: Open-Meteo gets the places you picked, for their forecast and air quality, with no account. Notifications, notes, alarms, tiles and scripts stay on your computer.',
          },
          {
            q: 'Does Ctrl Space work with Google or Nextcloud calendars and to-dos?',
            a: 'Yes. Calendars and task lists come through Evolution Data Server and GNOME Online Accounts, so accounts set up there show in the calendar and tasks cards, and ticking a to-do off writes back to the account.',
          },
          {
            q: 'Which languages is Ctrl Space available in?',
            a: 'Ctrl Space is translated into 76 languages using Project Fluent, with dates and numbers in the region\'s format.',
          },
        ],
      },
      features: {
        eyebrow: 'Capabilities',
        title: 'Everything on Your Panel & Desktop, Without Clutter',
        subtitle:
          'Designed to match COSMIC natively while giving power users deep control over profiles, desktop widgets, launchers, hardware, and dev environments.',
        cards: [
          {
            tag: 'Profiles & Starter Layouts',
            title: 'Unified Profiles, Card-First Settings & Recent Files',
            description:
              'Switch full Popup and Desktop setups in one click with 4 built-in starter layouts (Minimal, Everyday, Focus, Dashboard) or your own saved profiles.',
            bullets: [
              'Redesigned card-first Popup & localized Desktop settings with categorized filterable card pickers',
              'Offline opt-in Recent files card for recent documents, downloads & screenshots — zero extra Flatpak permissions',
              'Stable 6-week Calendar & height-locked Weather cards eliminate popup layout jumps',
            ],
          },
          {
            tag: 'Desktop Widgets',
            title: 'Pin-to-Desktop Masonry Stacks & Layout Editor',
            description:
              'Pin any built-in or script card directly onto your COSMIC desktop via Settings → Desktop or cosmic-ext-applet-ctrl-space --widgets --edit.',
            bullets: [
              'GPU-rendered drag-and-drop Layout Editor with edge & neighbor snapping and stack width resizing',
              'Named Widget profiles (e.g. Work vs. Home) switchable manually or automatically via Scenes',
              'Background, Top, or Overlay layers with optional Click-through while panel popup stays reachable above',
            ],
          },
          {
            tag: 'Launcher, Windows & Clipboard',
            title: 'Start Menu Search, Live Windows & Wayland Clipboard',
            description:
              'Start typing anywhere in the popup to launch apps, jump to open windows, run quick commands, or calculate conversions.',
            bullets: [
              'Open windows card renders live preview thumbnails in 1–5 columns per row (click to focus or close)',
              'Native Wayland Clipboard history grids text & consecutive copied images with pinning and secret filtering',
              'Ctrl+Space opens it from anywhere; keyboard navigation (Tab, Ctrl+N/P/J/K) & customizable entrance animations',
            ],
          },
          {
            tag: 'Quick Tiles & Auto-Scenes',
            title: '22+ Tiles, Screen OCR & Automated Scenes',
            description:
              'Toggle Wi-Fi, Bluetooth, VPN, power profiles, Do Not Disturb, Game Mode, screen recording, Screen OCR (tesseract), and custom command tiles.',
            bullets: [
              'Pomodoro tile with daily focus stats and optional 20-20-20 eye-break reminders',
              'Scenes switch DND, dark style, DDC brightness, custom commands, Home Assistant & widget profiles together',
              'Auto-trigger scenes by schedule, camera/meeting activity, charger, Wi-Fi, monitor, Bluetooth, or app launch',
            ],
          },
          {
            tag: 'Daily Productivity',
            title: 'Calendar, Weather, Habits & Phone',
            description:
              'Rich interactive cards synced via Evolution Data Server, KDE Connect, and live weather forecasts.',
            bullets: [
              'Calendar with one-click video call Join buttons, week views, holidays & event countdowns',
              'Weather alerts before rain, snow, or hail, plus air quality and pollen metrics across swipable places',
              'Habits streak tracker, persistent grouped notifications & KDE Connect battery/ringing controls',
            ],
          },
          {
            tag: 'For Developers',
            title: 'Git, Uptime, Tailscale, Dev Telemetry & AI Usage',
            description:
              'Monitor repositories, servers, backups, containers, systemd units, SSH hosts, VMs, and local AI assistant limits in one glance.',
            bullets: [
              'Git projects, Uptime & ping, Backups (Timeshift/Snapper/systemd) & Tailscale peer/exit-node cards',
              'Docker Compose, libvirt VMs, systemd services, SSH targets & real-time open ports',
              'Live AI usage tracking (Claude Code, Codex, Antigravity) & custom shell Script Cards',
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
          'Native on COSMIC 1.11+, or standalone via ctrl-space --standalone on KDE Plasma Wayland, Hyprland, Sway, niri, Wayfire, labwc, river and Xfce/LXQt/Budgie Wayland. Optional packages (ddcutil, Docker, libvirt, gamemode, tesseract-ocr, tailscale, evolution-data-server) unlock extra cards.',
        cosmicStoreSteps: [
          'Open COSMIC Store, search for "Ctrl Space" under Applets, and click Install.',
          'Open COSMIC Settings → Desktop → Panel → Applets → Add applet → Ctrl Space.',
          'Ctrl+Space opens it from anywhere, set up on first start; for other keys, bind cosmic-ext-applet-ctrl-space --toggle.',
        ],
        sourceTitle: 'Build from Source',
        sourceDesc: 'Install dependencies on Debian/Ubuntu and run the local installer:',
        copyLabel: 'Copy',
        copiedLabel: 'Copied!',
        fullDocsText:
          'Looking for troubleshooting, translations, or full release documentation?',
        fullDocsCta: 'Continue to ctrlspace.dhanzs.dev',
      },
      architecture: {
        title: 'Technical Footprint',
        items: [
          { label: 'Latest Release', value: 'v2.4.6 · 2026-12-21' },
          { label: 'Language', value: 'Rust (1.93+)' },
          { label: 'Toolkit', value: 'COSMIC / libcosmic (Wayland)' },
          { label: 'Localization', value: 'Project Fluent (.ftl)' },
          { label: 'Distribution', value: 'COSMIC Store / Flatpak / .deb / .rpm / AUR / Nix' },
          { label: 'License', value: 'GNU GPL-3.0' },
          { label: 'Website', value: 'ctrlspace.dhanzs.dev' },
        ],
      },
      supportBanner: {
        title: 'Enjoying Ctrl Space on your COSMIC desktop?',
        description:
          'Visit the official Ctrl Space site for updates, star the repository on GitHub, or help sustain ongoing development.',
        websiteCta: 'ctrlspace.dhanzs.dev',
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
    homeFaq: {
      eyebrow: 'FAQ',
      title: 'Quick Answers',
      items: [
        {
          q: 'Who is Hánzs Dániel?',
          a: 'Hánzs Dániel (danielhanzs on GitHub) is a full-stack web, hybrid mobile and native software developer who builds complete products end to end: backend APIs, web frontends, cross-platform mobile apps and Linux desktop software. He is the author of Ctrl Space, an open-source quick settings applet for the COSMIC desktop.',
        },
        {
          q: 'What is dhanzs.dev?',
          a: 'dhanzs.dev is Hánzs Dániel\'s portfolio and open-source hub. It presents his projects — Ctrl Space, kolleraggregat.hu, cosmic-flatpak and ts-required-decorator — with links to their source code, and ways to sponsor the work.',
        },
        {
          q: 'What is Ctrl Space?',
          a: 'Ctrl Space (cosmic-ext-applet-ctrl-space) is a free, GPL-3.0 licensed quick settings and control center applet for the COSMIC desktop, written in Rust. One panel popup holds tiles, sliders, a calendar, the weather, notifications, to-dos and developer cards. The latest version is 2.4.5, and its own site is ctrlspace.dhanzs.dev.',
        },
        {
          q: 'Which technologies does he work with?',
          a: 'Rust and libcosmic for native Linux and Wayland software, Flatpak packaging, TypeScript and modern web stacks for frontends and backends, hybrid mobile development, and CI/CD automation.',
        },
        {
          q: 'How can I support the open-source work?',
          a: 'Through GitHub Sponsors (monthly or one-time) or Ko-fi. Starring the repositories and reporting issues on GitHub helps as well.',
        },
      ],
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
      title: 'Out of Ctrl Space',
      description:
        'The page you are looking for has drifted off course or does not exist.',
      backHome: 'Back to dhanzs.dev',
      exploreCtrlSpace: 'Explore Ctrl Space',
    },
  },
  hu: {
    meta: {
      siteName: 'dhanzs.dev',
      author: 'Hánzs Dániel',
      handle: 'danielhanzs',
      homeTitle: 'dhanzs.dev — Hánzs Dániel · Full-Stack Web, Mobil & Natív Fejlesztő',
      homeDescription:
        'Hánzs Dániel (danielhanzs) portfóliója: full-stack web-, hibrid mobil- és natív fejlesztő, a Ctrl Space COSMIC gyorsbeállítási applet szerzője.',
      ctrlSpaceTitle: 'Ctrl Space COSMIC és Wayland asztalokra — Gyorsbeállítások (v2.4.6) · dhanzs.dev',
      ctrlSpaceDescription:
        'A Ctrl Space (korábban Orbit) ingyenes, nyílt forráskódú gyorsbeállítási vezérlőközpont COSMIC-hoz és más Wayland asztalokhoz (KDE Plasma, Hyprland, Sway, niri, Wayfire, labwc, river, Xfce/LXQt/Budgie Wayland), Rustban; Ctrl+Space-szel nyílik.',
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
      ctrlSpace: 'Ctrl Space',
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
      ctaCtrlSpace: 'Ctrl Space megismerése',
      ctaProjects: 'Projektek',
      ctaSponsor: 'Támogass',
      stats: [
        { label: 'Fókusz', value: 'Web · Hibrid Mobil · Natív' },
        { label: 'Kiemelt OSS', value: 'Ctrl Space v2.4.5 (COSMIC)' },
        { label: 'Szemlélet', value: 'Ötlettől az éles üzemig' },
      ],
    },
    featured: {
      eyebrow: 'Kiemelt Open Source Projekt · v2.4.6',
      title: 'Ctrl Space — Vezérlőközpont COSMIC™ és Wayland asztalokra',
      description:
        'Teljes értékű gyorsbeállítási, alkalmazásindító és vezérlőközpont natívan COSMIC-ra, illetve standalone módban KDE Plasma, Hyprland, Sway, niri, Wayfire, labwc, river és Xfce/LXQt/Budgie Wayland alá. Egyesíti a gyorskapcsolókat, csúszkákat, a kezdő elrendezési Profilokat, asztali widget stackeket, élő ablakokat, Wayland vágólapot, Legutóbbi fájlokat, Home Assistantot és fejlesztői telemetriát.',
      highlights: [
        'v2.4.1: mostantól Ctrl Space, Ctrl+Space-szel bárhonnan nyílik; ikononként állítható panel, jobb klikkes ikon-popupok, feladatok fa szerkezetben',
        'Start Menü indító-kereső, élő ablak-előnézetek (1–5/sor), Wayland szöveg/kép vágólap és Képernyő OCR',
        'Asztali widget stackek (GPU Layout Editor, Background/Top/Overlay rétegek), auto-profilok és belépő animációk',
        '25+ kártya: Naptár, Időjárás, Szokások, Home Assistant, Tailscale, Git, Uptime, Mentések, Docker és AI limit',
      ],
      internalCta: 'Részletes belső bemutató',
      externalCta: 'Ugrás: ctrlspace.dhanzs.dev',
      githubCta: 'Forráskód (GitHub)',
      imageAlt:
        'A Ctrl Space felugró ablaka gyorsbeállítási csempékkel, hangerő- és fényerőcsúszkákkal, naptárral és időjárással',
    },
    projects: {
      eyebrow: 'Open Source Katalógus',
      title: 'Kiemelt Projektek és Repozitóriumok',
      subtitle:
        'Nyílt forráskódú asztali bővítmények, csomagolási repók és fejlesztői segédeszközök.',
      viewRepo: 'GitHub Repó',
      detailsPage: 'Részletes aloldal',
      officialSite: 'ctrlspace.dhanzs.dev',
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
        'A Ctrl Space fejlesztése, a Flatpak karbantartása és a nyílt eszközök publikálása a közösség segítségével halad előre. Ha a projektjeim megkönnyítik a mindennapi Linuxos vagy fejlesztői munkádat, egy támogatással nagyban segíted a folytatást.',
      githubSponsorsTitle: 'GitHub Sponsors',
      githubSponsorsDesc:
        'Havi rendszeres vagy egyszeri támogatás közvetlenül a GitHubon keresztül, platformdíj nélkül.',
      githubSponsorsCta: 'Támogatás GitHubon',
      kofiTitle: 'Ko-fi',
      kofiDesc:
        'Gyors egyszeri kávé-támogatás a késő esti Rust buildekhez, teszteléshez és az új kártyák fejlesztéséhez.',
      kofiCta: 'Hívj meg egy kávéra (Ko-fi)',
    },
    ctrlSpacePage: {
      breadcrumbHome: 'dhanzs.dev',
      breadcrumbCurrent: 'Ctrl Space',
      eyebrow: 'Belső Projekt Bemutató',
      title: 'Ctrl Space COSMIC™ és Wayland Asztali Környezetekhez',
      tagline:
        'Gyorsbeállítások, csúszkák, szinkronizált naptár, időjárás-radar, értesítések és fejlesztői kártyák — natívan COSMIC-on, standalone módban KDE Plasma, Hyprland, Sway, niri és más Wayland asztalokon.',
      disclaimer:
        'Nem hivatalos közösségi projekt — nem a System76 készíti vagy támogatja.',
      dedicatedSiteNotice:
        'A Ctrl Space saját dedikált weboldallal is rendelkezik a teljes dokumentációhoz és újdonságokhoz a ctrlspace.dhanzs.dev címen.',
      primaryWebsiteCta: 'Megnyitás: ctrlspace.dhanzs.dev',
      githubCta: 'Megtekintés GitHubon',
      sponsorCta: 'Ctrl Space támogatása',
      badges: ['v2.4.6', 'Rust', 'COSMIC 1.11+', 'Wayland', 'KDE / Sway / Hyprland / niri', 'Flatpak', 'GPL-3.0'],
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
            alt: 'A Ctrl Space egységes felugró ablaka: üdvözlés, csempék, csúszkák, naptár és időjárás levegőminőséggel',
          },
          {
            id: 'islands',
            title: 'Moduláris Szigetek',
            caption:
              'Különálló lebegő kártyaszigetek: gyorsbeállítások, naptár, AI használat, világórák és időzítők.',
            alt: 'A Ctrl Space kártyái külön szigetekként: gyorsbeállítások, naptár, AI használat, világórák, időzítők és ébresztők',
          },
          {
            id: 'settings',
            title: 'Popup Beállítások & Kártyaválasztó',
            caption:
              'Kártya-központú Popup beállítások élő drag-and-drop oszlop-előnézettel, szűrhető kártyaválasztóval, animációkkal és oszlopszélességgel.',
            alt: 'A Ctrl Space Popup beállításai: oszlopok, szigetek, élő drag-and-drop elrendezés és kategorizált kártyaválasztó',
          },
          {
            id: 'desktop-settings',
            title: 'Asztali Widget Stackek',
            caption:
              'Rögzíts kártyákat közvetlenül a COSMIC asztalra drag-and-drop Layout Editorral, Background/Top/Overlay rétegekkel, kategorizált választóval és menthető profilokkal.',
            alt: 'A Ctrl Space asztali widget stack beállításai: interaktív elrendezés-szerkesztő, átfedési rétegek és Desktop-only kapcsolók',
          },
          {
            id: 'profiles-settings',
            title: 'Kezdő Elrendezések & Profilok',
            caption:
              'Négy beépített kezdő elrendezés (Minimal, Everyday, Focus, Dashboard), plusz mentett Popup és Desktop profilok egykattintásos visszaállítással.',
            alt: 'A Ctrl Space Profilok oldala: beépített Minimal, Everyday, Focus és Dashboard kezdő elrendezések, valamint mentett Popup és Desktop profilok',
          },
          {
            id: 'columns',
            title: 'Háromoszlopos Műszerfal',
            caption:
              'Akár három független szélességű oszlopban (1–5 elem/sor): naptár, időjárás, órák, feladatok, jegyzet, rendszer-hőmérsékletek, GPU és AI használat.',
            alt: 'Ctrl Space három oszlopban: naptár, időjárás, órák, feladatok, jegyzet, rendszerkártya hőmérsékletekkel, GPU-val és AI használattal',
          },
        ],
      },
      demos: {
        eyebrow: 'Élő Kártya Animációk · v2.4.5',
        title: 'Minden Kártya Mozgás Közben',
        subtitle:
          '25 valódi animált WebP demó közvetlenül a COSMIC alól. Szűrj kategória szerint, vagy kattints bármelyikre a nagyításhoz.',
        zoomHint: 'Animáció nagyítása',
        categories: [
          { id: 'all', label: 'Összes kártya (25)' },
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
            alt: 'A Ctrl Space gyors-csempék és csúszkák animált bemutatója',
          },
          {
            id: 'island',
            category: 'core',
            title: 'Dinamikus Sziget',
            description: 'Élő médialejátszó vezérlők, borítókép, kimenetváltó és következő meeting.',
            alt: 'A Ctrl Space dinamikus sziget médialejátszó animált bemutatója',
          },
          {
            id: 'windows',
            category: 'core',
            title: 'Nyitott Ablakok',
            description: 'Élő ablak-előnézetek 1–5 oszlopban soronként — váltás vagy bezárás egy kattintással.',
            alt: 'A Ctrl Space nyitott ablakok élő előnézeti kártya animált bemutatója',
          },
          {
            id: 'audio',
            category: 'core',
            title: 'Hang & Keverő',
            description: 'Kimenetek, bemenetek és alkalmazásonkénti hangerő-csúszkák.',
            alt: 'A Ctrl Space hangkimenetek és app-szintű keverő animált bemutatója',
          },
          {
            id: 'notifications',
            category: 'core',
            title: 'Értesítések',
            description: 'Appok szerint csoportosított előzmények, szundi és beágyazott gombok.',
            alt: 'A Ctrl Space értesítési központ animált bemutatója',
          },
          {
            id: 'phone',
            category: 'core',
            title: 'Telefon (KDE Connect)',
            description: 'Élő akkumulátor-szint, csörgetés gomb és vágólap-megosztás.',
            alt: 'A Ctrl Space KDE Connect telefon kártya animált bemutatója',
          },
          {
            id: 'homeassistant',
            category: 'core',
            title: 'Home Assistant',
            description: 'Helyi lámpák, kapcsolók, jelenetek és szenzorok vezérlése LAN-on keresztül.',
            alt: 'A Ctrl Space Home Assistant helyi hálózati vezérlőkártya animált bemutatója',
          },
          {
            id: 'calendar',
            category: 'productivity',
            title: 'Naptár & Égbolt',
            description: 'Évszakos háttér, stabil 6 hetes nézet, ünnepnapok és napirend.',
            alt: 'A Ctrl Space naptár kártya animált bemutatója',
          },
          {
            id: 'weather',
            category: 'productivity',
            title: 'Időjárás & Levegőminőség',
            description: 'Animált időjárási körülmények, óránkénti sávok, pollen és esőriasztás.',
            alt: 'A Ctrl Space időjárás kártya animált bemutatója',
          },
          {
            id: 'clipboard',
            category: 'productivity',
            title: 'Vágólap Előzmények',
            description: 'Natív Wayland szöveg- és kép-előzmények rácsban, kitűzéssel és azonnali kereséssel.',
            alt: 'A Ctrl Space Wayland vágólap előzmények kártya animált bemutatója',
          },
          {
            id: 'recentfiles',
            category: 'productivity',
            title: 'Legutóbbi Fájlok',
            description: 'Offline gyorspolc a legutóbbi dokumentumokhoz, letöltésekhez és képernyőképekhez.',
            alt: 'A Ctrl Space offline Legutóbbi fájlok kártya animált bemutatója',
          },
          {
            id: 'tasks',
            category: 'productivity',
            title: 'Feladatok & Listák',
            description: 'Kipipálási animációk Evolution Data Server szinkronnal.',
            alt: 'A Ctrl Space feladatlista kártya animált bemutatója',
          },
          {
            id: 'habits',
            category: 'productivity',
            title: 'Szokások',
            description: 'Napi pipálható rutinok sorozatokkal (streak), 7 napos előzménnyel és gyors hozzáadással.',
            alt: 'A Ctrl Space Szokások követő kártya animált bemutatója',
          },
          {
            id: 'clocks',
            category: 'productivity',
            title: 'Órák, Időzítők & Ébresztők',
            description: 'Világórák, élő nevesített időzítők és ismétlődő ébresztők.',
            alt: 'A Ctrl Space órák és időzítők kártya animált bemutatója',
          },
          {
            id: 'notes',
            category: 'productivity',
            title: 'Gyorsjegyzet',
            description: 'Automatikusan mentett jegyzettömb interaktív markdown listákkal.',
            alt: 'A Ctrl Space gyorsjegyzet kártya animált bemutatója',
          },
          {
            id: 'system',
            category: 'dev',
            title: 'Rendszermonitor',
            description: 'Élő CPU- és hálózati görbék, GPU szenzorok, hőmérsékletek és lemezek.',
            alt: 'A Ctrl Space rendszermonitor kártya animált bemutatója',
          },
          {
            id: 'usage',
            category: 'dev',
            title: 'AI Asszisztens Használat',
            description: 'Munkamenet és heti limitek, tempójelző és 24 órás görbe (Claude, Codex, Antigravity).',
            alt: 'A Ctrl Space AI asszisztens használati kártya animált bemutatója',
          },
          {
            id: 'git',
            category: 'dev',
            title: 'Git Projektek',
            description: 'Ágak (branch), módosított fájlok és ahead/behind számlálók helyi repókban.',
            alt: 'A Ctrl Space Git projektek repófigyelő kártya animált bemutatója',
          },
          {
            id: 'uptime',
            category: 'dev',
            title: 'Uptime & Ping',
            description: 'HTTP státuszkódok és valós idejű válaszidő (latency) a szervereidhez és weboldalaidhoz.',
            alt: 'A Ctrl Space Uptime és Ping monitorozó kártya animált bemutatója',
          },
          {
            id: 'backups',
            category: 'dev',
            title: 'Mentések & Pillanatképek',
            description: 'Timeshift, Snapper és systemd backup időzítők állapota egy pillantásra.',
            alt: 'A Ctrl Space Mentések és pillanatképek kártya animált bemutatója',
          },
          {
            id: 'tailscale',
            category: 'dev',
            title: 'Tailscale',
            description: 'Tailnet állapot, eszközlista, exit node választás és egykattintásos SSH.',
            alt: 'A Ctrl Space Tailscale hálózat és exit node kártya animált bemutatója',
          },
          {
            id: 'docker',
            category: 'dev',
            title: 'Docker Compose',
            description: 'Futó Compose stackek és egykattintásos konténer indítás/leállítás.',
            alt: 'A Ctrl Space Docker Compose kártya animált bemutatója',
          },
          {
            id: 'services',
            category: 'dev',
            title: 'systemd Szolgáltatások',
            description: 'Élő állapot, start/stop/restart vezérlők és gyors naplónézet.',
            alt: 'A Ctrl Space systemd szolgáltatáskezelő animált bemutatója',
          },
          {
            id: 'ssh',
            category: 'dev',
            title: 'SSH Hosztok',
            description: 'Mentett SSH célpontok egykattintásos terminál-indítással.',
            alt: 'A Ctrl Space SSH hosztok kártya animált bemutatója',
          },
          {
            id: 'ports',
            category: 'dev',
            title: 'Nyitott Portok',
            description: 'Figyelő TCP/UDP portok és a hozzájuk tartozó folyamatok élőben.',
            alt: 'A Ctrl Space nyitott portok kártya animált bemutatója',
          },
        ],
      },
      whatsNew: {
        eyebrow: 'Újdonságok · v2.4.0 · 2026. december 17.',
        title: 'A paneled, ikonról ikonra',
        subtitle: 'A 2.4.0 verzióban ikononként döntheted el, mi álljon a panelen, jobb klikkre minden ikon a saját popupját nyitja, a feladat kártya pedig húzható fa szerkezetet kapott.',
        zoomHint: 'Animáció nagyítása',
        items: [
          {
            id: 'new-panel-settings',
            title: 'Minden panel ikon külön állítható',
            description: 'Ki, ha aktív, vagy mindig látszik — minden jelzőre és minden csempe ikonjára, akkor is, ha a kártyája nincs használatban. A sorrendet a beállítások előképén, húzással adod meg.',
            alt: 'Animált demó a Ctrl Space panel beállításairól: az óra előre húzva a panel előképén, az értesítések és a kamera kikapcsolva, a mikrofon mindig látszik',
          },
          {
            id: 'new-icon-popup',
            title: 'Jobb klikk az ikonra: csak az ő kártyája',
            description: 'Bluetooth, hang, AI használat, pomodoro: csak az, amiért jöttél, és mellékattintásra bezárul. Képernyőkép, színválasztó vagy OCR ikonon a jobb klikk azonnal el is indítja.',
            alt: 'Animált demó: jobb klikk a fejhallgató, a hangerő, az AI használat és a pomodoro ikonra a COSMIC panelen, mindegyik csak a saját Ctrl Space oldalát vagy kártyáját nyitja',
          },
          {
            id: 'new-tasks-tree',
            title: 'Feladatok fa szerkezetben',
            description: 'Hozz létre csoportokat, húzd beléjük és egymás alá a feladatokat, egy kattintással csukd össze őket. A Google és Nextcloud feladatlisták maguktól csoportként jelennek meg.',
            alt: 'Animált demó a Ctrl Space feladat kártyájáról: csoport létrehozása, feladatok behúzása és egymás alá rendezése, második csoport, összecsukás',
          },
          {
            id: 'new-panel-always',
            title: 'Mindig ott van, halványan, ha épp nincs mit mutatni',
            description: 'A „mindig látszik” ikon megtartja a helyét, és elhalványul, amíg nincs mögötte esemény, így a panel nem ugrál, ahogy az ikonok jönnek-mennek.',
            alt: 'Animált demó a Ctrl Space panel gombjáról: az ikonok alapállapotban, majd a kamera, mikrofon, pomodoro és néhány csempe mindig látszó, halvány ikonnal',
          },
        ],
        moreTitle: 'Még a 2.4.0-ban',
        more: [
          'A feladat kártya a beállított sorszám (3–30) után görget, és határidő, legújabb, legrégebbi vagy név szerint rendez.',
          'Csempe ikon akkor is állhat a panelen, ha a csempe nincs a vezérlők kártyán; az AI használat a kártyája nélkül is megjelenhet.',
          'A teljes képernyős elrendezés nem lóg bele a felső panelbe, ha dokk is van.',
          'Rövidebb Panel beállítóoldal; az, hogy mi látszik a panelen, külön oldalt kapott.',
          'Minden új felirat lefordítva mind a 76 nyelvre; frissített libcosmic és iced.',
        ],
        previousTitle: 'Közvetlenül előtte, a 2.3.0-ban · 2026. december 14.',
        previous: [
          'A teljes képernyős nézet közvetlen GPU-s layer-shell felületen fut: gyorsabban nyílik, és Super billentyűvel megnyitva azonnal gépelhetsz bele.',
          'A teljes képernyős nézet azon a monitoron nyílik, amelyre a panel be van állítva.',
          'Hangerő 150%-ig (túlerősítés) a kimenetre és a mikrofonra, a COSMIC Beállításokkal összhangban.',
          'A keresési találatok mind a négy nyílbillentyűvel bejárhatók: balra-jobbra is, fel-le pedig a rács mentén.',
          'A panel gombra kattintás után rögtön működik a gépeléses keresés; a teljes képernyő sötét háttere helyett kártyánkénti mattítás.',
        ],
        changelogCta: 'Teljes változásnapló a GitHubon',
      },
      faq: {
        eyebrow: 'GYIK',
        title: 'Ctrl Space: kérdések és válaszok',
        subtitle: 'Röviden: mi a Ctrl Space, hol fut, és hogyan telepítheted.',
        items: [
          {
            q: 'Mi a Ctrl Space?',
            a: 'A Ctrl Space (cosmic-ext-applet-ctrl-space) ingyenes, nyílt forráskódú gyorsbeállítási és vezérlőközpont applet a COSMIC asztali környezethez Linuxon. Egyetlen panel-popupban adja a gyorskapcsolókat, a hangerő- és fényerő-csúszkákat, a naptárat, az időjárást, az értesítéseket, a médiavezérlést, a feladatokat és a fejlesztői kártyákat — te döntöd el, mi látszik és milyen sorrendben.',
          },
          {
            q: 'Orbit volt a Ctrl Space régi neve?',
            a: 'Igen. A 2.4-es verzióig Orbit (cosmic-ext-applet-orbit) volt a neve. Frissítéskor megmaradnak a beállításaid és a helye a panelen, és mostantól Ctrl+Space-szel bárhonnan megnyitható.',
          },
          {
            q: 'Ki készíti a Ctrl Space-t?',
            a: 'A Ctrl Space-t Hánzs Dániel (danielhanzs) írja, aki full-stack web-, hibrid mobil- és natív fejlesztő. Nem hivatalos közösségi projekt: a COSMIC a System76 védjegye, a Ctrl Space-t nem a System76 készíti és nem is támogatja.',
          },
          {
            q: 'Ingyenes a Ctrl Space?',
            a: 'Igen. A Ctrl Space ingyenes és nyílt forráskódú, GNU GPL-3.0 licenc alatt, fiók, reklám és fizetős csomag nélkül. A fejlesztést GitHub Sponsors és Ko-fi támogatások segítik.',
          },
          {
            q: 'Milyen asztali környezeten és disztribúción fut?',
            a: 'A Ctrl Space natív panel appletként fut COSMIC 1.11+ alatt, standalone módban (ctrl-space --standalone) pedig minden zwlr_layer_shell_v1-et támogató Wayland compositoron: KDE Plasma 6 (Wayland), Hyprland, Sway, niri, Wayfire, labwc, river, Xfce 4.20+ Wayland, LXQt 2.x Wayland és Budgie Wayland. Elérhető .deb, .rpm, AUR, Nix, tarball és AppImage csomagokkal. A GNOME (Mutter), Pantheon és az X11-es sessionök nem támogatottak.',
          },
          {
            q: 'Hogyan telepíthetem a Ctrl Space-t?',
            a: 'Nyisd meg a COSMIC Store-t, keress rá a Ctrl Space-re az Applets alatt, és kattints a Telepítésre, majd add hozzá a panelhez: COSMIC Settings → Desktop → Panel → Applets → Add applet → Ctrl Space. Forrásból is fordítható Rust 1.93 vagy újabb verzióval, a tárolóban lévő ./install.sh futtatásával.',
          },
          {
            q: 'Mi az újdonság a Ctrl Space 2.4.0-ban?',
            a: 'A 2026. december 17-én megjelent 2.4.0 ikononként állítható panel láthatóságot hoz (ki, ha aktív, mindig látszik) húzással rendezhető előképpel, jobb klikkes saját popupot minden panel ikonhoz, csoportokat és húzható fa szerkezetet a feladatoknak (a feladatlisták csoportként jelennek meg), görgethető és rendezhető feladat kártyát, valamint javítást a teljes képernyős elrendezéshez felső panel és dokk mellett.',
          },
          {
            q: 'Mit küld a Ctrl Space az internetre?',
            a: 'Csak az időjárás megy ki a hálózatra: az Open-Meteo megkapja a kiválasztott helyeket az előrejelzéshez és a levegőminőséghez, fiók nélkül. Az értesítések, jegyzetek, ébresztők, csempék és szkriptek a gépeden maradnak.',
          },
          {
            q: 'Működik Google vagy Nextcloud naptárral és feladatokkal?',
            a: 'Igen. A naptárak és feladatlisták az Evolution Data Serveren és a GNOME Online Accounts-on keresztül érkeznek, így az ott beállított fiókok megjelennek a naptár és a feladat kártyán, a kipipált feladat pedig visszaíródik a fiókba.',
          },
          {
            q: 'Hány nyelven érhető el a Ctrl Space?',
            a: 'A Ctrl Space 76 nyelvre van lefordítva Project Fluenttel, a dátumok és számok a régió formátumában jelennek meg.',
          },
        ],
      },
      features: {
        eyebrow: 'Képességek',
        title: 'Minden a panelen és az asztalon, zsúfoltság nélkül',
        subtitle:
          'Natívan illeszkedik a COSMIC dizájnnyelvébe, miközben mély kontrollt ad a profilok, az asztali widgetek, az alkalmazásindító, a hardver és a fejlesztői környezet felett.',
        cards: [
          {
            tag: 'Profilok & Elrendezések',
            title: 'Egységes Profilok, Kártyaközpontú Beállítások & Legutóbbi Fájlok',
            description:
              'Válts teljes Popup és Desktop összeállítást egy kattintással a 4 beépített kezdő elrendezéssel (Minimal, Everyday, Focus, Dashboard) vagy saját mentett profilokkal.',
            bullets: [
              'Újratervezett kártya-központú Popup és honosított Desktop beállítások szűrhető kártyaválasztóval',
              'Offline Legutóbbi fájlok kártya dokumentumokhoz, letöltésekhez és képernyőképekhez — extra Flatpak engedélyek nélkül',
              'Stabil 6 hetes Naptár és rögzített magasságú Időjárás — többé nem ugrik a felület váltáskor',
            ],
          },
          {
            tag: 'Asztali Widgetek',
            title: 'Asztalra Rögzíthető Stackek & Layout Editor',
            description:
              'Rögzíts bármilyen beépített vagy script kártyát a COSMIC asztalra a Settings → Desktop menüben vagy a cosmic-ext-applet-ctrl-space --widgets --edit paranccsal.',
            bullets: [
              'GPU-gyorsított drag-and-drop Layout Editor szomszéd- és él-igazítással, szélesség-állítással',
              'Elnevezett Widget profilok (pl. Munka vs. Otthon) kézi vagy Scene-alapú automatikus váltással',
              'Background, Top vagy Overlay réteg opcionális átkattintással — a panel felugrója mindig legfelül marad',
            ],
          },
          {
            tag: 'Indító, Ablakok & Vágólap',
            title: 'Start Menü Kereső, Élő Ablakok & Wayland Vágólap',
            description:
              'Kezdj el gépelni bárhol a felugróban alkalmazások indításához, nyitott ablakokhoz ugráshoz, gyorsparancsokhoz vagy átváltásokhoz.',
            bullets: [
              'Nyitott ablakok kártya élő előnézetekkel, soronként 1–5 oszlopban (fókusz vagy bezárás)',
              'Natív Wayland vágólap-előzmények szöveghez és képekhez, kitűzéssel és jelszókezelő-szűréssel',
              'Ctrl+Space-szel bárhonnan megnyílik; teljes billentyűs navigáció (Tab, Ctrl+N/P/J/K) és testreszabható animációk',
            ],
          },
          {
            tag: 'Csempék & Auto-Profilok',
            title: '22+ Csempe, Képernyő OCR & Automatizált Jelenetek',
            description:
              'Wi-Fi, Bluetooth, VPN, teljesítménymód, Ne zavarjanak, Game Mode, képernyőfelvétel, Képernyő OCR (tesseract) és saját parancs-csempék.',
            bullets: [
              'Pomodoro csempe napi fókusz-statisztikával és opcionális 20-20-20 szemkímélő emlékeztetővel',
              'A Scenes egyszerre vált DND-t, sötét módot, DDC fényerőt, Home Assistant jelenetet és widget profilt',
              'Automatikus aktiválás időzítés, kamera/meeting, töltő, Wi-Fi, monitor, Bluetooth vagy alkalmazásindítás alapján',
            ],
          },
          {
            tag: 'Napi Produktivitás',
            title: 'Naptár, Időjárás, Szokások & Telefon',
            description:
              'Élő kártyák Evolution Data Server szinkronnal, KDE Connecttel és részletes időjárási előrejelzéssel.',
            bullets: [
              'Naptár egykattintásos videóhívás Csatlakozás gombbal, heti nézettel, ünnepekkel és visszaszámlálóval',
              'Figyelmeztetés eső, hó, jégeső előtt, plusz levegőminőség és pollenadatok több város között lapozva',
              'Szokások sorozatkövetéssel, csoportosított értesítések és KDE Connect vezérlés',
            ],
          },
          {
            tag: 'Fejlesztőknek',
            title: 'Git, Uptime, Tailscale, Telemetria & AI Használat',
            description:
              'Repók, szerverek, mentések, konténerek, systemd szolgáltatások, SSH hosztok, VM-ek és AI asszisztens limitek egy pillantásra.',
            bullets: [
              'Git projektek, Uptime & ping, Mentések (Timeshift/Snapper/systemd) és Tailscale peer/exit-node kártyák',
              'Docker Compose, libvirt VM-ek, systemd egységek, SSH célpontok és valós idejű nyitott portok',
              'Élő AI használat követés (Claude Code, Codex, Antigravity) és egyedi shell Script Kártyák',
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
          'Natív COSMIC 1.11+ alatt, vagy standalone módban (ctrl-space --standalone) KDE Plasma Wayland, Hyprland, Sway, niri, Wayfire, labwc, river és Xfce/LXQt/Budgie Wayland alatt. Opcionális csomagok (ddcutil, Docker, libvirt, gamemode, tesseract-ocr, tailscale, evolution-data-server) extra kártyákat nyitnak meg.',
        cosmicStoreSteps: [
          'Nyisd meg a COSMIC Store-t, keress rá az "Ctrl Space" névre az Applets alatt, és kattints a Telepítésre.',
          'COSMIC Settings → Desktop → Panel → Applets → Add applet → Ctrl Space.',
          'Ctrl+Space-szel bárhonnan megnyílik, ezt első induláskor beállítja; más billentyűkhöz a cosmic-ext-applet-ctrl-space --toggle parancsot kösd be.',
        ],
        sourceTitle: 'Fordítás forrásból',
        sourceDesc: 'Telepítsd a függőségeket Debian/Ubuntu alatt, majd futtasd a telepítőt:',
        copyLabel: 'Másolás',
        copiedLabel: 'Másolva!',
        fullDocsText:
          'Hibaelhárítást, fordítási útmutatót vagy teljes dokumentációt keresel?',
        fullDocsCta: 'Tovább a ctrlspace.dhanzs.dev oldalra',
      },
      architecture: {
        title: 'Technikai Adatok',
        items: [
          { label: 'Legújabb kiadás', value: 'v2.4.6 · 2026-12-21' },
          { label: 'Nyelv', value: 'Rust (1.93+)' },
          { label: 'Környezet', value: 'COSMIC / libcosmic (Wayland)' },
          { label: 'Honosítás', value: 'Project Fluent (.ftl)' },
          { label: 'Terjesztés', value: 'COSMIC Store / Flatpak / .deb / .rpm / AUR / Nix' },
          { label: 'Licenc', value: 'GNU GPL-3.0' },
          { label: 'Hivatalos oldal', value: 'ctrlspace.dhanzs.dev' },
        ],
      },
      supportBanner: {
        title: 'Hasznos a Ctrl Space a COSMIC asztalodon?',
        description:
          'Látogasd meg a Ctrl Space hivatalos weboldalát a frissítésekért, adj csillagot GitHubon, vagy támogasd a folyamatos fejlesztést.',
        websiteCta: 'ctrlspace.dhanzs.dev',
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
    homeFaq: {
      eyebrow: 'GYIK',
      title: 'Gyors válaszok',
      items: [
        {
          q: 'Ki az a Hánzs Dániel?',
          a: 'Hánzs Dániel (GitHubon danielhanzs) full-stack web-, hibrid mobil- és natív szoftverfejlesztő, aki teljes termékeket épít az elejétől a végéig: backend API-kat, webes felületeket, többplatformos mobilappokat és Linux asztali szoftvereket. Ő a Ctrl Space, a COSMIC asztalhoz készült nyílt forráskódú gyorsbeállítási applet szerzője.',
        },
        {
          q: 'Mi a dhanzs.dev?',
          a: 'A dhanzs.dev Hánzs Dániel portfóliója és open-source központja. Bemutatja a projektjeit — Ctrl Space, kolleraggregat.hu, cosmic-flatpak és ts-required-decorator — a forráskódjukra mutató linkekkel, és a munka támogatásának módjaival.',
        },
        {
          q: 'Mi a Ctrl Space?',
          a: 'A Ctrl Space (cosmic-ext-applet-ctrl-space) ingyenes, GPL-3.0 licencű gyorsbeállítási és vezérlőközpont applet a COSMIC asztalhoz, Rustban írva. Egyetlen panel-popupban adja a csempéket, csúszkákat, a naptárat, az időjárást, az értesítéseket, a feladatokat és a fejlesztői kártyákat. A legújabb verzió a 2.4.5, saját oldala a ctrlspace.dhanzs.dev.',
        },
        {
          q: 'Milyen technológiákkal dolgozik?',
          a: 'Rust és libcosmic natív Linux és Wayland szoftverekhez, Flatpak csomagolás, TypeScript és modern webes eszközök frontendhez és backendhez, hibrid mobilfejlesztés és CI/CD automatizálás.',
        },
        {
          q: 'Hogyan támogathatom a nyílt forráskódú munkát?',
          a: 'GitHub Sponsors-on (havi vagy egyszeri) vagy Ko-fin. Az is segít, ha csillagozod a tárolókat és hibát jelentesz GitHubon.',
        },
      ],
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
      exploreCtrlSpace: 'Ctrl Space megtekintése',
    },
  },
};
