// Everything on the home page comes from here. Only facts confirmed in PRODUCT.md.

export type Platform = "iOS" | "Android" | "Web";
export const PLATFORMS: Platform[] = ["iOS", "Android", "Web"];

export const person = {
  name: "Christianto Wibisono Darmawan",
  shortName: "Christianto W. Darmawan",
  role: "Software Engineer",
  location: "Jakarta, Indonesia",
  timezone: "GMT+7",
  email: "wibid26@gmail.com",
  phone: "+62 852-9881-2266",
  phoneHref: "tel:+6285298812266",
  github: { handle: "wibidarmawan", url: "https://github.com/wibidarmawan" },
  linkedin: { handle: "wibidarmawan", url: "https://www.linkedin.com/in/wibidarmawan/" },
  availability:
    "Open to full-time roles and freelance projects, on any platform or stack. Remote or Jakarta-hybrid.",
};

export type Release = {
  id: string;
  company: string;
  role: string;
  period: string;
  changes: string[];
  // notes: which of this role's changes belong to the app (indexes into `changes`).
  // built: what the app is and what you built in it, for the Projects page. Until it's
  //   filled in, the Projects page falls back to the role's `notes`.
  // role, period: shown for this app when they differ from the release's (overlapping roles).
  // writeup: the slug of a content/projects/*.mdx file about this app, once one exists.
  shipped: {
    name: string;
    platform: Platform;
    role?: string;
    period?: string;
    stack: string;
    notes: number[];
    built?: string[];
    writeup?: string;
    // A public URL (App Store, website), shown as a label beside the name on the Projects page.
    link?: string;
    // Home page feature row: one or two sentences, the panel's colour, and its picture: an App
    // Store screenshot as it is, or a bare device screen (framed: true) drawn inside a phone.
    summary?: string;
    tone?: string;
    visual?: { src: string; alt: string; width: number; height: number; framed?: boolean };
  }[];
};

// Newest first. Dates and roles follow the CV.
export const releases: Release[] = [
  {
    id: "tribun",
    company: "Tribun Network",
    role: "iOS Developer",
    period: "Jun 2025 – now",
    changes: [
      "The only iOS engineer: own the whole iOS lifecycle, from architecture, code and tests to App Store submission and post-release maintenance.",
      "Lead the iOS product roadmap with product managers, turning business requirements into technical specs.",
      "Use spec-driven development: each feature starts as a written spec (goals, non-goals, decisions and open questions for product) before any code, and keeps a living doc of how it works once shipped.",
      "Run App Store Connect end to end: provisioning profiles, certificates, TestFlight and Apple's review guidelines.",
      "Led the modularization of TribunX: moved its features into a modular local Swift package (TribunXKit), where TCA feature modules never import each other and open other screens through a shared screen factory.",
      "Built Tribun NewsRoom from scratch: an offline-first iOS app that lets Tribun's regional journalists file stories, photos and video from the field.",
    ],
    shipped: [
      {
        name: "TribunX",
        platform: "iOS",
        stack: "Swift, SwiftUI, TCA, SPM, Moya, Firebase",
        notes: [0, 1, 2, 3, 4],
        writeup: "tribunx-modularization",
        link: "https://apps.apple.com/id/app/tribunx/id6448592070",
        summary:
          "Tribun Network's national news app. I'm its only iOS engineer, and I led its modularization into a local Swift package.",
        tone: "#1d6fe0",
        visual: {
          src: "/images/shipped/tribunx-home.webp",
          width: 920,
          height: 2000,
          framed: true,
          alt: "TribunX home screen: topic stories, channel shortcuts and the Lagi Ramai Dibahas list of trending stories",
        },
      },
      {
        name: "Tribun NewsRoom",
        platform: "iOS",
        period: "Sep 2026 – now",
        stack: "Swift, SwiftUI, MVVM, Clean Architecture, Core Data",
        notes: [5],
        summary:
          "An offline-first iOS app I built from scratch, so Tribun's regional journalists can file stories, photos and video from the field.",
        tone: "#c9a227",
        visual: {
          src: "/images/shipped/newsroom.webp",
          width: 920,
          height: 2000,
          framed: true,
          alt: "Tribun NewsRoom home screen: the reporter's story count, shortcuts to write a story, record audio and upload photos or video, and their coverage history",
        },
        built: [
          "Built it from scratch as the internal field-reporting app for journalists across Tribun's regional newsrooms, released to them as Tribun Sync.",
          "Made it offline-first: stories, drafts and photo albums save on the device and submit from a queue when the connection returns.",
          "Sent photos and video through a background upload service that resumes after dropped connections and expired sessions.",
          "Added a story composer with rich text, location search and voice dictation, in Indonesian and English, on iOS 16 and later.",
          "Organised it into self-contained feature modules on a clean architecture, with a script that checks the module boundaries.",
        ],
      },
    ],
  },
  {
    id: "lion-parcel",
    company: "Lion Parcel",
    role: "Software Engineer, iOS and Frontend",
    period: "Jun 2022 – Jun 2025",
    changes: [
      "Led development of a private CocoaPods library of reusable components that kept the Lion Parcel app's UI consistent.",
      "Maintained the Lion Parcel customer iOS apps and delivered new features in an Agile team with product, design and backend, using MVVM.",
      "Reviewed code against the team's coding standards and maintained unit tests to keep the codebase reliable.",
      "From May 2024, also on the frontend team: built new Pintoko.com features with designers, product managers and backend developers.",
      "Improved Pintoko.com's interfaces and user experience with current design patterns and best practices.",
    ],
    shipped: [
      {
        name: "Lion Parcel customer apps",
        platform: "iOS",
        role: "Software Engineer, iOS",
        stack: "Swift, MVVM",
        notes: [1, 2],
        link: "https://apps.apple.com/id/app/lion-parcel/id1455977134",
        summary:
          "Lion Parcel's customer apps for sending and tracking parcels. I maintained them and shipped new features with product, design and backend.",
        tone: "#d42027",
        visual: {
          src: "/images/shipped/lion-parcel-home.webp",
          width: 920,
          height: 2000,
          framed: true,
          alt: "Lion Parcel home screen: a promo banner, Pickup and Drop-off, parcel tracking and shortcuts for rates, claims, reports and chat",
        },
      },
      {
        name: "Internal iOS design-system library",
        platform: "iOS",
        role: "Software Engineer, iOS",
        stack: "Swift, CocoaPods",
        notes: [0],
      },
      {
        name: "Pintoko.com web frontend",
        platform: "Web",
        role: "Software Engineer, Frontend",
        period: "May 2024 – Jun 2025",
        stack: "Vue 3, TypeScript, Tailwind CSS, Quasar",
        notes: [3, 4],
      },
    ],
  },
  {
    id: "digimaster",
    company: "PT Digimaster Inovasi Cemerlang",
    role: "Android and iOS Developer",
    period: "May 2021 – May 2022",
    changes: [
      "Built an Android event-registration app for Catholic churches in Keuskupan Agung Jakarta, with event registration, ticket scanning and free courses.",
      "Added new features to the 360 Living by Bintaro Jaya apps on Android.",
      "From September 2021, also built the 360 Living by Bintaro Jaya iOS app: real-time transport schedules, utility bills, a complaint system, news, and facility and commercial-place details.",
      "Turned client requirements into user stories with designers, Scrum Masters and backend developers.",
    ],
    shipped: [
      {
        name: "Keuskupan Agung Jakarta event registration",
        platform: "Android",
        role: "Android Developer",
        stack: "Kotlin, XML",
        notes: [0],
      },
      {
        name: "360 Living by Bintaro Jaya",
        platform: "iOS",
        role: "iOS Developer",
        period: "Sep 2021 – May 2022",
        stack: "Swift, UIKit, MVVM",
        notes: [2, 3],
        link: "https://apps.apple.com/id/app/360-living-by-bintaro-jaya/id1599054185",
      },
    ],
  },
];

// Personal projects: built on your own time, outside any employer.
export type PersonalProject = {
  name: string;
  platform: Platform;
  period: string;
  summary: string;
  did: string[];
  stack: string;
  // A public URL (App Store, website, repo), shown as a link on the name.
  link?: string;
  // The slug of a content/projects/*.mdx file about this project, once one exists.
  writeup?: string;
  // Drafts show only in development (`npm run dev`), never on the live site.
  draft?: boolean;
};

// Newest first. The section is hidden on the live site until a non-draft entry exists.
const personalEntries: PersonalProject[] = [
  {
    name: "This portfolio",
    platform: "Web",
    period: "Nov 2026",
    summary: "The site you're on: my portfolio, built in Next.js with an interactive terminal on the home page.",
    did: [
      "Built it on the Next.js App Router with React and TypeScript, styled with Tailwind CSS and shadcn/ui components.",
      "Made the home page terminal: commands for experience, projects, skills and contact, with Tab autocomplete, a ghost suggestion as you type and ↑/↓ history.",
      "Wrote the projects and blog in MDX, so adding a file adds a page, each with its own generated share image.",
      "Added a contact form on a server action that validates every field, ignores bots through a hidden field and sends through Resend.",
      "Animated it with smooth scrolling, scroll-driven reveals and page transitions on React's View Transitions; under reduced motion the page stands still and transitions become short fades.",
    ],
    stack: "Next.js, React, TypeScript, Tailwind CSS, MDX, shadcn/ui",
  },
  {
    name: "KataX",
    platform: "Web",
    period: "Jan 2026",
    summary: "A Wordle-inspired word game in Indonesian: guess the five-letter word in six tries.",
    did: [
      "Built the whole game in Vue 3 and TypeScript: the board, an on-screen keyboard and physical keyboard input.",
      "Wrote the guess evaluation in two passes over the solution's letter counts, so repeated letters are marked correctly.",
      "Checked guesses against a dictionary of about 9,000 Indonesian five-letter words, loaded at startup with a small built-in fallback list.",
      "Saved the game in progress, statistics and win streaks in localStorage, so a reload never loses a game and solved words don't repeat.",
      "Added tile reveal and row shake animations, a how-to-play guide, and result sharing as an emoji grid through the Web Share API, with a clipboard fallback.",
    ],
    stack: "Vue 3, TypeScript, Tailwind CSS, Vite",
    link: "https://kataxx.netlify.app",
  },
];

export const personal = personalEntries.filter(
  (p) => process.env.NODE_ENV === "development" || !p.draft,
);

export const firstShipped: Record<Platform, string> = {
  Android: "2021",
  iOS: "2021",
  Web: "2024",
};

// The iOS skills from `compatibility`, grouped for the home page Toolkit card. Keep the two
// in step: every iOS skill listed there appears in exactly one group here.
export const iosToolkit: { label: string; items: string[] }[] = [
  { label: "Language and UI", items: ["Swift", "SwiftUI", "UIKit", "SnapKit"] },
  { label: "Architecture", items: ["TCA", "MVVM", "VIPER", "Clean Architecture", "RxSwift"] },
  {
    label: "Data and networking",
    items: ["Core Data", "Realm", "Keychain", "URLSession", "Alamofire", "Moya"],
  },
  { label: "Packages", items: ["SPM", "CocoaPods"] },
];

export const compatibility: { label: string; value: string }[] = [
  {
    label: "iOS",
    value:
      "Swift, SwiftUI, UIKit, TCA, MVVM, VIPER, RxSwift, SnapKit, Core Data, Realm, Keychain, URLSession, Alamofire, Moya, CocoaPods, SPM, Clean Architecture",
  },
  { label: "Android", value: "Kotlin, Java, XML, MVVM, Clean Architecture" },
  {
    label: "Web",
    value: "Vue 3, Next.js, React, TypeScript, Tailwind CSS, Quasar, Vite, MDX, shadcn/ui",
  },
  { label: "SDKs", value: "Firebase, Airbridge, Marfeel, Google Mobile Ads, Mixpanel, AppsFlyer" },
  { label: "Tooling", value: "Fastlane, App Store Connect, TestFlight, Git, CI/CD, Jira, Figma" },
  {
    label: "Education",
    value: "Sam Ratulangi University, Bachelor of Computer Science, 2015 – 2020",
  },
];
