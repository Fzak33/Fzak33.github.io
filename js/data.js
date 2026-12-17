/*
 * All portfolio content lives here. Edit this file only; the layout reads from it.
 * Facts come from the CV (assets/cv.pdf). Company apps stay unnamed (confidentiality).
 */
window.PORTFOLIO = {
  name: "Faris Zakarneh",
  shortName: "FARIS",
  role: "Flutter Developer",
  location: "Amman, Jordan",
  photo: { src: "assets/me.webp", alt: "Portrait of Faris Zakarneh smiling, wearing a blue blazer" },
  hud: { label: "HIGH SCORE", value: "12 APPS" },

  about: [
    "Flutter Developer who delivered 12 apps in 14 months. 3 of them are live on Google Play.",
    "I build clean, tested apps with Cubit and Clean Architecture, and work in a 6+ person Agile team.",
    "I also build Node.js REST APIs."
  ],
  stats: [
    { label: "APPS DELIVERED", value: 12 },
    { label: "LIVE ON GOOGLE PLAY", value: 3 },
    { label: "UNIT TEST FILES", value: 86 }
  ],

  // Each project is one LEVEL card. Images: phone screenshots (WebP), shown in a phone frame.
  projects: [
    {
      name: "Aqeel",
      summary: "A marketplace app where pharmacies in Jordan trade medicines and buy from warehouses.",
      highlights: [
        "Live on the App Store and Google Play.",
        "Pharmacy, warehouse and medical-supplies marketplaces with price offers, bundles, cart and orders.",
        "Arabic and English with full RTL support, plus light and dark themes.",
        "Push notifications with Firebase Cloud Messaging and OneSignal.",
        "My role: Flutter developer, author of 64 of the 68 commits in the app repository."
      ],
      tech: ["Flutter", "Dart", "Bloc/Cubit", "Dio", "REST API", "FCM", "OneSignal", "Arabic/English (RTL)"],
      images: [
        { src: "assets/projects/aqeel-1.webp", alt: "Aqeel home screen in dark mode with offers, quick actions and listing status", width: 432, height: 935 },
        { src: "assets/projects/aqeel-2.webp", alt: "Aqeel pharmacy marketplace in dark mode: medicine cards with discounts, Add to Cart and Submit Offer", width: 432, height: 935 },
        { src: "assets/projects/aqeel-3.webp", alt: "Aqeel market screen listing the pharmacy, warehouse and devices marketplaces", width: 432, height: 935 },
        { src: "assets/projects/aqeel-4.webp", alt: "Aqeel home screen in Arabic with a right-to-left layout", width: 432, height: 935 }
      ],
      links: {
        play: "https://play.google.com/store/apps/details?id=com.aqeeljo.aqeel",
        appStore: "https://apps.apple.com/jo/app/aqeel/id6832274532",
        source: ""    // Left empty on purpose: the code is private.
      }
    }
  ],

  // POWER-UPS. icon: dot | cherry | ghost | pellet
  skills: [
    { group: "Flutter", icon: "dot", items: ["Dart", "Bloc/Cubit", "Provider", "Clean Architecture", "MVVM", "get_it", "Dio", "go_router", "Hive", "Unit Testing"] },
    { group: "Firebase", icon: "cherry", items: ["Authentication", "Cloud Firestore", "Cloud Functions", "Storage", "Cloud Messaging (FCM)", "AdMob"] },
    { group: "Features", icon: "ghost", items: ["Google Maps", "Mapbox", "Socket.IO", "In-App Purchases", "Google/Apple Sign-In", "Biometrics", "Offline Mode", "Arabic/English (RTL)"] },
    { group: "Backend & Tools", icon: "pellet", items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Postman", "Git", "GitHub", "Jira", "Trello", "Play Console"] }
  ],

  // HIGH SCORES: experience + education
  experience: [
    {
      date: "Oct 2025 – Present",
      role: "Flutter Developer",
      company: "Tulips Technology",
      points: [
        "Delivered 12 Flutter apps for 10 client products in a 6+ person Agile team.",
        "Shipped 3 apps to Google Play.",
        "Wrote 86 unit test files for Cubits and repositories across 5 apps.",
        "Built offline maps and audio for a travel app, real-time IoT monitoring with Socket.IO, and a full salon booking flow."
      ]
    },
    {
      date: "2023 – Present",
      role: "Co-Founder & Full-Stack Developer",
      company: "Izees (e-commerce app)",
      points: [
        "Launched a Flutter e-commerce app on the App Store and Google Play.",
        "Built the Node.js/Express REST API and MongoDB database."
      ]
    }
  ],
  education: [
    { date: "Feb 2026", role: "B.Sc. Software Engineering", company: "Hashemite University, Zarqa" }
  ],

  contact: {
    email: "fariszakarneh@gmail.com",
    github: "https://github.com/Fzak33",
    linkedin: "https://www.linkedin.com/in/faris-zakarneh",
    cv: "assets/cv.pdf"
  }
};
