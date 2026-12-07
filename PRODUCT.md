# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People hiring a software engineer, either as an employee or as a freelancer/contractor, for any kind of project and stack (mobile, web or otherwise): recruiters, engineering managers, founders and clients. They arrive from a CV, LinkedIn or a referral link, usually skim on a laptop or phone between other candidates, and need to decide quickly whether to reach out.

Their job on the site: confirm the level, see real shipped work across platforms, judge whether he can take on their stack, and find a way to get in touch.

## Product Purpose

The personal portfolio of Christianto Wibisono Darmawan, a software engineer based in Jakarta (GMT+7). It exists to turn a visit into a conversation about a role or a freelance project, on any platform or stack (repositioned from iOS-only by the owner 2026-12-07).

Success: a qualified visitor contacts him by email or phone.

## Positioning

Generalist software engineer, open to any project and stack. The evidence is real shipped work on iOS (Swift, SwiftUI, App Store Connect through release, his deepest experience), Android (Kotlin) and the web (Vue 3 + TypeScript). The claim is that he has already crossed platforms and stacks several times and ships on each, so a new stack is the next thing to learn, not a reason to pass. Never list a stack he has not shipped with.

## Operating Context

- Previous portfolio (Vue 3 + Vite) lives at `~/Documents/Project/portfolio`; its content is the source for this site. Its look is not binding.
- Content is maintained by the owner himself; project write-ups are MDX files in `content/projects/`, blog posts are MDX files in `content/blog/`.
- Site structure (decided 2026-11-24): About is the home page (`/`); then Projects, Blog and Contact. The Contact page has a contact form (sent through a form service the owner signs up for) with his email and phone beside it.
- Availability (updated 2026-12-07): open to full-time roles and freelance projects, on any platform or stack. Remote or Jakarta-hybrid.

## Capabilities and Constraints

- Sections carried over from the previous site: hero, about, now, experience, projects, indie product (Photobooth), skills, education, contact.
- Project pages are written in MDX; adding a file adds a page.
- Undecided: whether Photobooth is featured without imagery; whether a CV download is added later; hosting and domain.

## Brand Commitments

- Full name: Christianto Wibisono Darmawan. Short form: Christianto W. Darmawan.
- Role title: Software Engineer (was iOS Engineer until 2026-12-07).

## Evidence on Hand

Confirmed for public use, from the previous site and the owner's CV (Experience follows the CV, 2026-11-25):

- **Experience**
  - Tribun Network, iOS Developer, Jun 2025 to present; the only iOS engineer since mid-2026 (corrected by the owner 2026-12-06: other iOS developers committed until Jul 2026).
  - Lion Parcel, Software Engineer (iOS), Jun 2022 to Jun 2025; and Software Engineer (Frontend), May 2024 to Jun 2025, in parallel.
  - PT Digimaster Inovasi Cemerlang, Android Developer, May 2021 to May 2022; and iOS Developer, Sep 2021 to May 2022, in parallel.
- **Projects**
  - TribunX, Tribun Network's national news iOS app (name confirmed by the owner 2026-11-25). Stack is TCA in a local SPM package (TribunXKit), Moya and Firebase; no Fastlane in the repo. The modularization (features never import each other, screens open through a shared screen factory) confirmed for public use 2026-12-06. Spec-driven planning (a written spec per feature with goals, non-goals, decisions and open questions, then a plan; living docs of shipped features) confirmed by the owner 2026-12-07; the specs themselves stay private. Write-up `content/projects/tribunx-modularization.mdx` (build times, code size and module names included) published by the owner 2026-12-06.
  - Tribun NewsRoom, released internally as Tribun Sync: offline-first field-reporting iOS app for Tribun's regional journalists, built from scratch, Sep 2026 to present (SwiftUI, MVVM, Clean Architecture, Core Data, background uploads, voice dictation, iOS 16+). Confirmed for public use 2026-12-06. Blog post `content/blog/offline-first-uploads-ios.mdx` (its upload design: background URLSession outbox, retry schedule, reachability refresh, unknown outcomes), drafted from the NewsRoom repo, published by the owner 2026-12-06.
  - Lion Parcel customer iOS apps: maintained them and developed new features (confirmed by the owner 2026-11-25).
  - Lion Parcel internal iOS design-system library (CocoaPods).
  - Pintoko.com web frontend modernization (Vue 3, TypeScript, Tailwind, Quasar).
  - 360 Living by Bintaro Jaya residential iOS app (UIKit, MVVM).
  - Keuskupan Agung Jakarta event-registration Android app (Kotlin).
- **Personal project:** KataX, a Wordle-inspired Indonesian word game (Vue 3, TypeScript, Tailwind, Vite), Jan 2026; a personal side project, confirmed by the owner 2026-12-06. Published 2026-12-06; live at kataxx.netlify.app.
- **Personal project:** this portfolio (Next.js, React, TypeScript, Tailwind CSS, MDX, shadcn/ui), Nov 2026; listed on the Projects page at the owner's request, 2026-12-07.
- **Indie product:** Photobooth, an iOS photobooth product for live events, weddings and brand activations, designed, built and operated solo.
- **Skills**
  - iOS: Swift, SwiftUI, UIKit, TCA, MVVM, VIPER, RxSwift, SnapKit, Core Data, Realm, Keychain, URLSession, Alamofire, Moya, CocoaPods, SPM, Clean Architecture (VIPER, Alamofire, Realm and Keychain confirmed by the owner 2026-12-07; URLSession from the NewsRoom upload work).
  - Android: Kotlin, Java, XML.
  - Web: Vue 3, Next.js, React, TypeScript, Tailwind CSS, Quasar, Vite, MDX, shadcn/ui (Vite from KataX; Next.js, React, MDX and shadcn/ui from this portfolio; both added 2026-12-07).
  - SDKs: Firebase, Airbridge, Marfeel, Google Mobile Ads, Mixpanel, AppsFlyer (Airbridge, Marfeel and Google Mobile Ads added from TribunX work, 2026-12-06).
  - Tooling: Fastlane, App Store Connect, TestFlight, Git, CI/CD, Jira, Figma (TestFlight added 2026-12-07; Jira and Figma confirmed by the owner 2026-12-07).
- **Education:** Sam Ratulangi University, Bachelor of Computer Science, 2015 to 2020.
- **Contact:** email wibid26@gmail.com; phone +62 852-9881-2266 (approved for public display); Jakarta, Indonesia; GitHub github.com/wibidarmawan and LinkedIn linkedin.com/in/wibidarmawan (confirmed by the owner 2026-12-06).

Not on hand. Future work must not invent or display these:

- Crash-free rate or any other app metric (the previous site's 99.6% figure is not approved).
- Release numbers, "last shipped" timestamps, or live-status tickers.
- Real screenshots of client apps, or Photobooth photos (the previous site used placeholders and an "indicative concept" mock).
- A CV/resume PDF.
- Testimonials, client logos, download counts or App Store ratings.

## Product Principles

1. **Range leads, depth backs it.** Every surface presents him as a software engineer open to any project and stack; the shipped iOS, Android and web work is the evidence. iOS depth shows in the work itself, not as the headline identity.
2. **Only real, shipped work.** Show what actually shipped and what he actually did. When evidence is missing, leave the space out rather than fill it with mocks or numbers.
3. **Seconds to decide, one step to reach.** A hiring visitor should grasp role, level and availability on first view and reach contact details in one action from anywhere.
4. **Plain, specific, first person.** Concrete statements about what he owned and shipped, not adjectives about himself.
