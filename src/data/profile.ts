// Single source of truth for site content. Edit here, not in the markup.
import type { ImageMetadata } from "astro";
import egwAudiobooks from "../assets/work/egw-audiobooks.webp";
import egwInspiration from "../assets/work/egw-inspiration.webp";
import egwReader from "../assets/work/egw-reader.webp";
import egwSearch from "../assets/work/egw-search.webp";
import enhancerPhotos from "../assets/work/enhancer-photos.webp";
import enhancerVideos from "../assets/work/enhancer-videos.webp";
import egwLogo from "../assets/logos/egw.webp";
import enhancerLogo from "../assets/logos/enhancer.webp";
import shalomlyLogo from "../assets/logos/shalomly.webp";
import shalomlyBible from "../assets/work/shalomly-bible.webp";
import shalomlyEvents from "../assets/work/shalomly-events.webp";
import shalomlyHome from "../assets/work/shalomly-home.webp";
import shalomlyTheme from "../assets/work/shalomly-theme.webp";
import shalomlyWebBible from "../assets/work/shalomly-web-bible.webp";
import shalomlyWebOverview from "../assets/work/shalomly-web-overview.webp";

export const profile = {
  name: "Peter BK",
  role: "Flutter & Python Developer",
  location: "Itahari, Nepal",
  email: "peterbk1998@gmail.com",
  resume: "/Peter-BK-Resume.pdf",
  links: {
    github: "https://github.com/drumkiller-peter",
    linkedin: "https://www.linkedin.com/in/peter-bk-a01028165/",
  },
  summary:
    "I have spent five years shipping production apps to Google Play, the App Store and the Microsoft Store. Right now I work on EGW Writings, a reading and listening app that runs on phones, tablets, the web, desktops and watches. Most of my work lives at the seam between a Flutter client and the API behind it: offline sync, state that survives a bad connection, and architecture that a team can keep extending.",
};

export type Shot = { src: ImageMetadata; alt: string };
export type Link = { label: string; href: string };

// A detail is a plain line, or a highlight with a short title a visitor can scan.
export type Detail = string | { title: string; text: string };

export type Project = {
  name: string;
  /** App icon shown beside the name, as on an app store. */
  logo?: ImageMetadata;
  platforms: string;
  summary: string;
  role?: string;
  details: Detail[];
  stack: string[];
  link?: Link;
  shots?: Shot[];
};

export const featured: Project[] = [
  {
    name: "EGW Writings",
    logo: egwLogo,
    platforms: "iOS, Android, web, macOS, Windows, Linux, TV, wearables",
    summary:
      "A large reading and listening app for a library of books, built from one Flutter codebase for every screen size from a watch to a desktop.",
    role: "Lead developer on the Bible, search and performance. One of the app’s two main contributors, with more than 2,500 commits since 2023.",
    details: [
      {
        title: "Split-screen Bible",
        text: "Bible versions and commentaries open side by side in panes you can drag to reorder, on phones, tablets, foldables, the web and desktop.",
      },
      {
        title: "The whole Bible feature",
        text: "Built from its first screen: versions, commentaries beside the text, cross-references, reading appearance, versions that download for offline use, and the last verse read synced across devices.",
      },
      {
        title: "AI and keyword search",
        text: "AI answers with a written summary and numbered sources, keyword search across all books, Ellen White’s writings or the Bible, Bible references shown in every version and commentary, and search history synced across devices.",
      },
      {
        title: "Performance",
        text: "A local Drift cache so screens open from the device instead of waiting on the network, book imports moved off the UI thread into isolates, commentaries preloaded in the background, and lazy-loaded lists.",
      },
    ],
    stack: ["Flutter", "BLoC", "Drift", "GraphQL", "Isolates"],
    link: {
      label: "EGW3 on the App Store",
      href: "https://apps.apple.com/np/app/egw3/id6450880835",
    },
    shots: [
      {
        src: egwReader,
        alt: "Book reader showing a chapter with numbered verses",
      },
      {
        src: egwSearch,
        alt: "Search results with a written summary and numbered source references",
      },
      {
        src: egwAudiobooks,
        alt: "Audiobooks screen with a featured title and library categories",
      },
      {
        src: egwInspiration,
        alt: "Dark-theme daily inspiration screen with a week calendar and prayer cards",
      },
    ],
  },
  {
    name: "Shalomly",
    logo: shalomlyLogo,
    platforms: "iOS, Android, web, FastAPI. Piloting with SBC Church",
    summary:
      "A white-label platform for churches: one Flutter codebase that each church ships as its own branded app, all served by one multi-tenant API.",
    role: "Built alone, end to end: the product, the design, the Flutter app for phones and the web, and the FastAPI backend.",
    details: [
      {
        title: "White-label by design",
        text: "A build script turns one codebase into each church’s own app, with its name, icon, colours and store identity. A theme editor lets a church restyle its app without a new release.",
      },
      {
        title: "Multi-tenant API",
        text: "FastAPI and MongoDB, with every record scoped to its church, and seven roles with rules for who may grant which.",
      },
      {
        title: "Church Workspace",
        text: "An admin dashboard on phone and web for members, events, prayer requests and giving, with monthly trends and giving books by Bikram Sambat month or fiscal year.",
      },
      {
        title: "Made for Nepali churches",
        text: "English and Nepali throughout, the Bikram Sambat calendar, giving statements as Devanagari PDFs, and a hymnbook converted from old Preeti-font PDFs to Unicode.",
      },
      {
        title: "Member app",
        text: "Bible with parallel versions, cross-references and highlights synced across devices, plus songbook, events, prayer, sermons and push notifications.",
      },
      {
        title: "Built to last",
        text: "More than 1,000 backend tests, every architecture decision written down as an ADR, and GitHub Actions builds for testers.",
      },
    ],
    stack: ["Flutter", "BLoC", "Drift", "FastAPI", "MongoDB", "Firebase"],
    link: {
      label: "Open the live web app",
      href: "https://shalomly-web.onrender.com/",
    },
    shots: [
      {
        src: shalomlyHome,
        alt: "SBC Church home screen with this week’s worship, quick links to sermons and groups, and today’s scripture",
      },
      {
        src: shalomlyBible,
        alt: "Bible reader showing John 9 in an English and a Nepali version, one above the other",
      },
      {
        src: shalomlyEvents,
        alt: "Church calendar for the Bikram Sambat month of Mangsir 2083 with Gregorian dates, filters and an upcoming event",
      },
      {
        src: shalomlyTheme,
        alt: "Theme editor where a church picks its colours and logos, with a live preview of its home screen",
      },
      {
        src: shalomlyWebOverview,
        alt: "Church Workspace overview on the web: active members, upcoming worship, money given, church balance trend and balance by fund",
      },
      {
        src: shalomlyWebBible,
        alt: "Web Bible reader with Luke 3 in Nepali and English side by side and a cross-references panel",
      },
    ],
  },
  {
    name: "Youth Summit desktop and field apps",
    platforms: "Windows desktop, Android, iOS",
    summary:
      "Two apps for a book distribution program. The desktop app keeps records offline and syncs later; the field app keeps students and leaders connected on the ground.",
    details: [
      "Desktop record-keeping that works without a network and syncs on reconnect",
      "Live student and leader locations on Google Maps",
      "SOS alerts, chat and distribution records in the field app",
    ],
    stack: ["Flutter", "Google Maps", "WebSockets", "SQLite"],
  },
  {
    name: "Video & Photo Enhancer",
    logo: enhancerLogo,
    platforms: "macOS, open source",
    summary:
      "A free Mac app that cleans up, compresses and converts videos and photos, and cuts the background out of photos and logos. It works entirely offline, so nothing is uploaded.",
    details: [
      "Before and after preview with trim, crop, speed and a logo watermark, plus one-click presets for WhatsApp, Reels, YouTube and email",
      "Compresses to a target size, such as under 20 MB, and exports several files in a queue",
      "Background removal and portrait blur on the device with Apple’s Vision framework",
      "A Python engine driving ffmpeg, a web interface, and a native Swift app around them",
    ],
    stack: ["Python", "ffmpeg", "Swift", "JavaScript"],
    link: {
      label: "Source on GitHub",
      href: "https://github.com/drumkiller-peter/video_photo_enhancer",
    },
    shots: [
      {
        src: enhancerVideos,
        alt: "Videos tab comparing a video before and after enhancement, with a trim bar and one-click presets",
      },
      {
        src: enhancerPhotos,
        alt: "Photos tab removing the white background from a church logo, shown on a see-through checkerboard",
      },
    ],
  },
];

export const otherWork: { name: string; note: string; href?: string }[] = [
  {
    name: "KLIQ U",
    note: "Remote Coach white-label platform: many branded coaching apps from one Flutter project",
    href: "https://apps.apple.com/np/app/kliq-u/id6445960028",
  },
  {
    name: "Mahajodi",
    note: "Matrimonial app with Firebase and Stripe payments",
  },
  {
    name: "Gaadi Bazaar",
    note: "Vehicle marketplace, Flutter front end with data caching",
  },
  {
    name: "Sanduk",
    note: "Ed-tech platform, Flutter front end with animations and caching",
  },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  note?: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Software Engineer",
    company: "WebPoint Solutions",
    period: "Mar 2022 – Present",
    note: "Joined as Associate Software Engineer, promoted June 2024",
    points: [
      "Lead Flutter development on several cross-platform apps for mobile, web and desktop",
      "Design modular architectures with BLoC and Provider that stay easy to extend and test",
      "Profile and optimize builds to cut load time and keep the UI smooth",
      "Integrate REST APIs, offline caching and localization",
      "Mentor junior developers, review code and maintain deployment pipelines",
    ],
  },
  {
    role: "Associate Software Engineer, part-time",
    company: "Remote Coach Solutions",
    period: "Jun 2023 – Feb 2024",
    points: [
      "Built white-label fitness apps, producing many branded apps from one codebase",
      "Set up environment-based configuration and app flavors per brand",
      "Integrated analytics, push notifications and payment gateways",
    ],
  },
  {
    role: "Junior Flutter Developer",
    company: "Nandi Technology",
    period: "Apr 2021 – Mar 2022",
    points: [
      "Built mobile UI with Flutter and Firebase",
      "Published apps to Google Play and the App Store",
      "Integrated REST APIs and improved app performance",
    ],
  },
];

export const skills: [string, string][] = [
  ["Languages", "Dart, Python, JavaScript"],
  ["Frameworks", "Flutter, FastAPI, Next.js"],
  ["Architecture", "Clean Architecture, BLoC, Provider, Riverpod, GetX, GetIt"],
  ["Data", "Firebase, Firestore, PostgreSQL, MongoDB, SQLite, Drift"],
  ["Integrations", "REST, WebSockets, Google Maps, Stripe, eSewa, Khalti"],
  [
    "Practice",
    "CI/CD, offline sync, localization, push notifications, AI-assisted development",
  ],
];

export const education = [
  {
    title: "B.Sc. Computer Science and Information Technology",
    place: "Tribhuvan University",
    period: "2016 – 2022",
  },
];
