// Everything on the home page comes from here. Only facts confirmed in PRODUCT.md.

export type Platform = "iOS" | "Android" | "Web";
export const PLATFORMS: Platform[] = ["iOS", "Android", "Web"];

export const person = {
  name: "Christianto Wibisono Darmawan",
  shortName: "Christianto W. Darmawan",
  role: "iOS Engineer",
  location: "Jakarta, Indonesia",
  timezone: "GMT+7",
  email: "wibid26@gmail.com",
  phone: "+62 852-9881-2266",
  phoneHref: "tel:+6285298812266",
  availability:
    "Open to senior iOS roles and freelance iOS work, remote or Jakarta-hybrid.",
};

export type Release = {
  id: string;
  company: string;
  role: string;
  period: string;
  // Platforms first shipped in this role, in the order they arrived.
  newPlatforms: { platform: Platform; since: string }[];
  changes: string[];
  // notes: which of this role's changes belong to the app (indexes into `changes`).
  // writeup: the slug of a content/projects/*.mdx file about this app, once one exists.
  shipped: { name: string; platform: Platform; stack: string; notes: number[]; writeup?: string }[];
};

// Newest first. Platforms accumulate from the bottom up.
export const releases: Release[] = [
  {
    id: "tribun",
    company: "Tribun Network",
    role: "iOS Developer, solo iOS owner",
    period: "Jun 2025 – now",
    newPlatforms: [],
    changes: [
      "Own the whole iOS lifecycle: architecture, code, tests, submission and post-release.",
      "Lead the iOS roadmap with product managers, turning business needs into specs.",
      "Run App Store Connect end to end: provisioning, certificates, TestFlight and review compliance.",
    ],
    shipped: [
      {
        name: "National news app for one of Indonesia's largest news networks",
        platform: "iOS",
        stack: "Swift, SwiftUI, MVVM, Fastlane",
        notes: [0, 1, 2],
      },
    ],
  },
  {
    id: "lion-parcel",
    company: "Lion Parcel",
    role: "Software Engineer, iOS then Frontend",
    period: "Jun 2022 – Jun 2025",
    newPlatforms: [{ platform: "Web", since: "May 2024" }],
    changes: [
      "Built a private CocoaPods component library that standardised the iOS design system and cut duplicated UI code.",
      "Shipped production features end to end with MVVM and Clean Architecture, from spec to App Store.",
      "Drove code-review standards and unit-test coverage across the iOS team.",
      "Moved to the frontend team in May 2024 and delivered new Pintoko.com features on modernised UIs.",
    ],
    shipped: [
      {
        name: "Internal iOS design-system library",
        platform: "iOS",
        stack: "Swift, CocoaPods",
        notes: [0, 1, 2],
      },
      {
        name: "Pintoko.com web frontend",
        platform: "Web",
        stack: "Vue 3, TypeScript, Tailwind CSS, Quasar",
        notes: [3],
      },
    ],
  },
  {
    id: "digimaster",
    company: "PT Digimaster Inovasi Cemerlang",
    role: "Mobile Developer, Android then iOS",
    period: "May 2021 – May 2022",
    newPlatforms: [
      { platform: "Android", since: "May 2021" },
      { platform: "iOS", since: "Sep 2021" },
    ],
    changes: [
      "Started on Android: an event-registration app for Catholic churches under Keuskupan Agung Jakarta, with registration, ticket scanning and free courses.",
      "Moved to iOS in September 2021 and built the 360 Living iOS app from scratch: live transport schedules, utility bills, complaints, news and facility details.",
      "Turned client requirements into stories with designers, Scrum Masters and backend engineers.",
    ],
    shipped: [
      {
        name: "Keuskupan Agung Jakarta event registration",
        platform: "Android",
        stack: "Kotlin, XML",
        notes: [0, 2],
      },
      {
        name: "360 Living by Bintaro Jaya",
        platform: "iOS",
        stack: "Swift, UIKit, MVVM",
        notes: [1, 2],
      },
    ],
  },
];

// Platform state per release: shipped before it, first shipped in it, or not yet.
export type TargetState = "carried" | "new" | "none";

export function targetsFor(index: number): Record<Platform, TargetState> {
  const state = { iOS: "none", Android: "none", Web: "none" } as Record<
    Platform,
    TargetState
  >;
  // Walk from the oldest release up to this one.
  for (let i = releases.length - 1; i >= index; i--) {
    for (const { platform } of releases[i].newPlatforms) {
      state[platform] = i === index ? "new" : "carried";
    }
  }
  return state;
}

export const firstShipped: Record<Platform, string> = {
  Android: "2021",
  iOS: "2021",
  Web: "2024",
};

export const compatibility: { label: string; value: string }[] = [
  {
    label: "iOS",
    value:
      "Swift, SwiftUI, UIKit, TCA, MVVM, RxSwift, SnapKit, CocoaPods, SPM, Clean Architecture",
  },
  { label: "Android", value: "Kotlin, Java, XML, MVVM, Clean Architecture" },
  { label: "Web", value: "Vue 3, TypeScript, Tailwind CSS, Quasar" },
  { label: "SDKs", value: "Firebase, Mixpanel, AppsFlyer" },
  { label: "Tooling", value: "Fastlane, App Store Connect, Git, CI/CD" },
  {
    label: "Education",
    value: "Sam Ratulangi University, Bachelor of Computer Science, 2015 – 2020",
  },
];
