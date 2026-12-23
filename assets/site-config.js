/**
 * CENTRAL SITE CONFIGURATION — LittleRoom / ArcadeGamesWeb
 * =========================================================================
 * Edit THIS single file to update contact email, studio branding,
 * store links, or add new games to the catalog.
 *
 * NOTE: Static legal pages (/privacy-policy, /politica-de-privacidad,
 * /terms, /terminos-y-condiciones, /support) also contain full fallback
 * HTML text so Google Play, App Store Connect, and AdMob crawlers can
 * read everything without JavaScript. When you change `supportEmail` here,
 * remember to also find-and-replace it across the HTML files.
 */
window.SITE_CONFIG = {
  studioName: "LittleRoom",
  studioTagline: "Indie Arcade Studio",
  developerName: "Giovanni Fabian",
  supportEmail: "giovanni.fabian@outlook.com",
  githubProfile: "https://github.com/giovanniFT27",
  githubRepo: "https://github.com/giovanniFT27/ArcadeGamesWeb",
  admobPublisherId: "pub-9949743881125113",
  lastUpdatedISO: "2026-12-22",
  lastUpdatedLabel: {
    es: "22 de diciembre de 2026",
    en: "December 22, 2026"
  },
  defaultLang: "es",

  // Featured flagship game highlighted in the hero and dedicated showcase
  featuredGame: {
    id: "arcade-sports-club",
    title: "Arcade Sports Club",
    packageId: "com.Arcade.SportsGames",
    // Paste your live store URLs here once published (leave "" to display Coming Soon):
    // Example Google Play: "https://play.google.com/store/apps/details?id=com.Arcade.SportsGames"
    // Example App Store:   "https://apps.apple.com/app/id0000000000"
    playStoreUrl: "",
    appStoreUrl: "",
    icon: "assets/arcade-sports-club-icon.png",
    heroImage: "assets/hero-arcade-sports.jpg"
  },

  // Scalable game catalog: add, remove, or reorder games right here!
  // Category options: "sports" | "retro" | "puzzle" | "upcoming"
  // Status options:   "live" | "soon"
  games: [
    {
      id: "arcade-sports-club",
      title: "Arcade Sports Club",
      category: "sports",
      accent: "cyan",
      status: "soon",
      featured: true,
      icon: "assets/arcade-sports-club-icon.png",
      image: "assets/hero-arcade-sports.jpg",
      packageId: "com.Arcade.SportsGames",
      // Replace with direct store URLs once live:
      playStoreUrl: "",
      appStoreUrl: "",
      badge: {
        es: "Juego destacado · 3 en 1",
        en: "Featured Game · 3-in-1"
      },
      summary: {
        es: "Acción deportiva arcade 3D estilo anime con Smash Stars Tennis 1v1, Kick Stars Soccer 5v5, Dunk Stars Basketball 3v3, personalización 3D y tienda de monedas.",
        en: "Anime-styled 3D arcade sports action featuring Smash Stars Tennis 1v1, Kick Stars Soccer 5v5, Dunk Stars Basketball 3v3, 3D customization, and coin shop."
      },
      tags: {
        es: ["Deportes 3D", "Estilo Anime", "Android & iOS"],
        en: ["3D Sports", "Anime Style", "Android & iOS"]
      }
    },
    {
      id: "qixart",
      title: "QixArt",
      category: "retro",
      accent: "gold",
      status: "live",
      featured: false,
      image: "assets/game-qixart.jpg",
      // Replace with exact Google Play details?id=... URL from Play Console:
      playStoreUrl: "https://play.google.com/store/search?q=QixArt+LittleRoom&c=apps",
      appStoreUrl: "",
      badge: {
        es: "Arcade & Arte",
        en: "Arcade & Art"
      },
      summary: {
        es: "Reinvención moderna del clásico Qix: traza líneas, captura territorio y revela obras maestras históricas como cartas digitales holográficas para tu museo virtual.",
        en: "A modern reimagining of classic Qix: draw lines, capture territory, and reveal iconic master paintings as collectible holographic cards for your virtual museum."
      },
      tags: {
        es: ["Qix", "Coleccionables", "Museo Virtual"],
        en: ["Qix", "Collectibles", "Virtual Museum"]
      }
    },
    {
      id: "cherry-gals",
      title: "Cherry Gals: Qix Arcade Retro",
      category: "retro",
      accent: "pink",
      status: "live",
      featured: false,
      image: "assets/game-cherry-gals.jpg",
      // Replace with exact Google Play details?id=... URL from Play Console:
      playStoreUrl: "https://play.google.com/store/search?q=Cherry+Gals+Qix+Arcade+Retro+LittleRoom&c=apps",
      appStoreUrl: "",
      badge: {
        es: "Arcade Retro",
        en: "Retro Arcade"
      },
      summary: {
        es: "Estrategia arcade inspirada en Qix y Pac-Man con retos contrarreloj, power-ups dinámicos, IA variada y cartas holográficas 3D desbloqueables.",
        en: "Retro arcade strategy inspired by Qix and Pac-Man with timed challenges, dynamic power-ups, varied enemy AI, and unlockable 3D holographic cards."
      },
      tags: {
        es: ["Retro", "Power-Ups", "Cartas 3D"],
        en: ["Retro", "Power-Ups", "3D Cards"]
      }
    },
    {
      id: "find-out-mansion",
      title: "Find Out Mansion",
      category: "puzzle",
      accent: "orange",
      status: "live",
      featured: false,
      image: "assets/game-find-out-mansion.jpg",
      // Replace with exact Google Play details?id=... URL from Play Console:
      playStoreUrl: "https://play.google.com/store/search?q=Find+Out+Mansion+LittleRoom&c=apps",
      appStoreUrl: "",
      badge: {
        es: "Puzzle 3D · Escape",
        en: "3D Puzzle · Escape"
      },
      summary: {
        es: "Aventura 3D de supervivencia y escape room. Resuelve acertijos mecánicos y lógicos, reúne objetos clave y esquiva enemigos dentro de una mansión laberíntica.",
        en: "An immersive 3D survival and escape-room adventure. Solve logic and mechanical puzzles, gather key items, and evade patrolling foes in an ancient mansion."
      },
      tags: {
        es: ["Escape Room", "Puzzle 3D", "Supervivencia"],
        en: ["Escape Room", "3D Puzzle", "Survival"]
      }
    }
  ]
};
