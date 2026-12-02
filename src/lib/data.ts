// ============================================
// PORTFOLIO DATA - each project lives at /work/<slug>
// ============================================

export interface Project {
  slug: string;
  title: string;
  location?: string;
  description: string;
  coverImage: string;
  images: string[];
  year?: string;
  coverVideoDesktop?: string;
  coverVideoMobile?: string;
  coverPoster?: string;
  coverAlignBottom?: boolean; // anchor the cover video to the bottom of the frame
  coverPlayOnce?: boolean; // the cover video plays through once instead of looping
}

export interface TravelLocation {
  slug: string;
  title: string;
  coverImage: string;
  description: string;
  areas: TravelArea[];
  tagline?: string; // short card line when `description` is a full paragraph
  coverVideoDesktop?: string;
  coverVideoMobile?: string;
  coverPoster?: string;
  coverAlignBottom?: boolean; // anchor the cover video to the bottom of the frame
  coverPlayOnce?: boolean; // the cover video plays through once instead of looping
  films?: LocationFilm[]; // films shown above the photos, each with its frames
}

export interface LocationFilm {
  title: string;
  description: string;
  video: string;
  poster: string;
  aspect: string; // CSS aspect-ratio of the video, e.g. "4/3"
  frames: string[];
}

export interface TravelArea {
  name: string;
  images: string[];
}

// ============================================
// WORK PAGES (listed in this order on /work)
// ============================================

export const travelLocations: TravelLocation[] = [
  {
    slug: "symphony-of-movement",
    title: "A Symphony of Movement",
    coverImage: "/featured/symphony-of-movement-card-poster.jpg",
    description: "A short film shot across South Korea over a week, asking a simple question: what am I running from?",
    coverVideoDesktop: "/featured/symphony-of-movement-card-desktop.mp4",
    coverVideoMobile: "/featured/symphony-of-movement-card-mobile.mp4",
    coverPoster: "/featured/symphony-of-movement-card-poster.jpg",
    coverAlignBottom: true,
    areas: [],
  },
  {
    slug: "rakkojae",
    title: "Rakkojae, Seoul",
    coverImage: "/work/travel-destination/rakkojae/hero.jpg",
    // Preview loop is 8s from 0:40 of the film
    coverVideoDesktop: "/featured/rakkojae-card-desktop.mp4",
    coverVideoMobile: "/featured/rakkojae-card-mobile-wide.mp4",
    coverPoster: "/featured/rakkojae-card-poster.jpg",
    tagline: "A night in a hanok, and a tea ceremony revived from another century.",
    description:
      "Rakkojae is a restored hanok in Seoul’s Bukchon, over a hundred years old, where every beam and paper wall slows you down. I stayed a night and joined a tea ceremony with live gayageum, then made a film and photographs of both.",
    areas: [
      {
        name: "Cultural Ceremony",
        images: [
          "/work/travel-destination/rakkojae/1.jpg",
          "/work/travel-destination/rakkojae/2.jpg",
          "/work/travel-destination/rakkojae/3.jpg",
          "/work/travel-destination/rakkojae/5.jpg",
          "/work/travel-destination/rakkojae/6.jpg",
          "/work/travel-destination/rakkojae/7.jpg",
          "/work/travel-destination/rakkojae/8.jpg",
          "/work/travel-destination/rakkojae/9.jpg",
          "/work/travel-destination/rakkojae/10.jpg",
        ],
      },
      {
        name: "Hanok Stay",
        images: [
          "/work/travel-destination/rakkojae/11.jpg",
          "/work/travel-destination/rakkojae/12.jpg",
          "/work/travel-destination/rakkojae/13.jpg",
          "/work/travel-destination/rakkojae/14.jpg",
          "/work/travel-destination/rakkojae/15.jpg",
          "/work/travel-destination/rakkojae/16.jpg",
          "/work/travel-destination/rakkojae/17.jpg",
        ],
      },
    ],
  },
  {
    slug: "insta360",
    title: "Insta360 Luna Ultra",
    coverImage: "/featured/insta360-card-poster.jpg",
    description: "A product film for the Insta360 Luna Ultra, shot around Singapore’s Gardens by the Bay and Marina Bay.",
    // Preview loop is the first 8s of the film
    coverVideoDesktop: "/featured/insta360-card-desktop.mp4",
    coverVideoMobile: "/featured/insta360-card-mobile.mp4",
    coverPoster: "/featured/insta360-card-poster.jpg",
    areas: [],
  },
  {
    slug: "through-my-eyes",
    title: "Through My Eyes",
    coverImage: "/featured/through-my-eyes-poster.jpg",
    description: "A short film stitched from moments across the places that have shaped how I see.",
    coverVideoDesktop: "/featured/through-my-eyes-card-desktop.mp4",
    coverVideoMobile: "/featured/through-my-eyes-card-mobile.mp4",
    coverPoster: "/featured/through-my-eyes-poster.jpg",
    areas: [],
  },
  {
    slug: "singapore",
    title: "Singapore",
    coverImage: "/work/travel-destination/singapore/cover.jpg",
    description: "A city where tradition meets futurism, captured through light, architecture, and the rhythm of everyday life.",
    // Preview loop is the first 8s of Telok Blangah House
    coverVideoDesktop: "/featured/telok-blangah-house-card-desktop.mp4",
    coverVideoMobile: "/featured/telok-blangah-house-card-mobile.mp4",
    coverPoster: "/featured/telok-blangah-house-card-poster.jpg",
    // New Singapore films go here, newest first
    films: [
      {
        title: "Telok Blangah House",
        description:
          "Telok Blangah House at 52 Telok Blangah Road is a freehold, nine-storey mixed-use building completed in 1983. Not a heritage landmark but a plain block of shops and homes, it carries the story of the HarbourFront and Keppel corridor’s shift from maritime hub to commercial and residential district.",
        video: "/featured/telok-blangah-house-full.mp4",
        poster: "/featured/telok-blangah-house-card-poster.jpg",
        aspect: "4/3",
        // Named by film timecode, in film order
        frames: ["05-54-08", "05-58-22", "06-01-07", "06-03-12", "06-05-16", "06-07-23", "06-13-05", "06-21-20", "06-25-01", "06-27-00", "06-31-10"].map(
          (t) => `/work/singapore/telok-blangah-house/${t}.jpg`,
        ),
      },
    ],
    areas: [
      {
        name: "Photographs",
        images: [
          "/work/travel-destination/singapore/1.jpg",
          "/work/travel-destination/singapore/2.jpg",
          "/work/travel-destination/singapore/3.jpg",
          "/work/travel-destination/singapore/4.jpg",
          "/work/travel-destination/singapore/5.jpg",
          "/work/travel-destination/singapore/6.jpg",
          "/work/travel-destination/singapore/7.jpg",
          "/work/travel-destination/singapore/8.jpg",
          "/work/travel-destination/singapore/9.jpg",
          "/work/travel-destination/singapore/10.jpg",
          "/work/travel-destination/singapore/11.jpg",
          "/work/travel-destination/singapore/12.jpg",
        ],
      },
    ],
  },
  {
    slug: "chile",
    title: "Chile",
    coverImage: "/work/travel-destination/chile/1.jpg",
    description: "Glacial waters, jagged peaks, and the raw grandeur of Patagonia.",
    areas: [
      {
        name: "Patagonia",
        images: [
          "/work/travel-destination/chile/2.jpg",
          "/work/travel-destination/chile/3.jpg",
          "/work/travel-destination/chile/4.jpg",
          "/work/travel-destination/chile/5.jpg",
          "/work/travel-destination/chile/6.jpg",
          "/work/travel-destination/chile/7.jpg",
          "/work/travel-destination/chile/8.jpg",
          "/work/travel-destination/chile/9.jpg",
          "/work/travel-destination/chile/10.jpg",
          "/work/travel-destination/chile/11.jpg",
          "/work/travel-destination/chile/12.jpg",
          "/work/travel-destination/chile/13.jpg",
        ],
      },
    ],
  },
  {
    slug: "japan",
    title: "Japan",
    coverImage: "/work/travel-destination/japan/tokyo/4.jpg",
    description: "A cinematic journey through Tokyo, Kyoto, Osaka, and Nara, capturing the contrast of tradition and modernity.",
    areas: [
      {
        name: "Tokyo",
        images: [
          "/work/travel-destination/japan/tokyo/1.jpg",
          "/work/travel-destination/japan/tokyo/2.jpg",
          "/work/travel-destination/japan/tokyo/5.jpg",
          "/work/travel-destination/japan/tokyo/6.jpg",
          "/work/travel-destination/japan/tokyo/7.jpg",
          "/work/travel-destination/japan/tokyo/8.jpg",
          "/work/travel-destination/japan/tokyo/9.jpg",
          "/work/travel-destination/japan/tokyo/10.jpg",
        ],
      },
      {
        name: "Kyoto",
        images: [
          "/work/travel-destination/japan/kyoto/1.jpg",
          "/work/travel-destination/japan/kyoto/2.jpg",
          "/work/travel-destination/japan/kyoto/3.jpg",
          "/work/travel-destination/japan/kyoto/4.jpg",
          "/work/travel-destination/japan/kyoto/5.jpg",
          "/work/travel-destination/japan/kyoto/6.jpg",
          "/work/travel-destination/japan/kyoto/7.jpg",
          "/work/travel-destination/japan/kyoto/8.jpg",
          "/work/travel-destination/japan/kyoto/9.jpg",
        ],
      },
      {
        name: "Nara",
        images: [
          "/work/travel-destination/japan/nara/1.jpg",
          "/work/travel-destination/japan/nara/2.jpg",
          "/work/travel-destination/japan/nara/3.jpg",
          "/work/travel-destination/japan/nara/4.jpg",
        ],
      },
      {
        name: "Osaka",
        images: [
          "/work/travel-destination/japan/osaka/1.jpg",
          "/work/travel-destination/japan/osaka/2.jpg",
          "/work/travel-destination/japan/osaka/3.jpg",
          "/work/travel-destination/japan/osaka/4.jpg",
        ],
      },
    ],
  },
  {
    slug: "death-valley",
    title: "Death Valley",
    coverImage: "/work/travel-destination/death-valley/1.jpg",
    description: "Endless desert, shifting dunes, and otherworldly landscapes in the hottest place on Earth.",
    areas: [
      {
        name: "Death Valley",
        images: [
          "/work/travel-destination/death-valley/2.jpg",
          "/work/travel-destination/death-valley/3.jpg",
          "/work/travel-destination/death-valley/4.jpg",
          "/work/travel-destination/death-valley/5.jpg",
          "/work/travel-destination/death-valley/6.jpg",
          "/work/travel-destination/death-valley/7.jpg",
          "/work/travel-destination/death-valley/8.jpg",
          "/work/travel-destination/death-valley/9.jpg",
          "/work/travel-destination/death-valley/10.jpg",
          "/work/travel-destination/death-valley/11.jpg",
          "/work/travel-destination/death-valley/12.jpg",
          "/work/travel-destination/death-valley/13.jpg",
          "/work/travel-destination/death-valley/14.jpg",
          "/work/travel-destination/death-valley/15.jpg",
        ],
      },
    ],
  },
  {
    slug: "united-kingdom",
    title: "United Kingdom",
    coverImage: "/work/travel-destination/united-kingdom/london/0.jpg",
    description: "From the streets of London to the cliffs of Seven Sisters and the wild beauty of Northern Ireland.",
    areas: [
      {
        name: "London",
        images: [
          "/work/travel-destination/united-kingdom/london/7.jpg",
          "/work/travel-destination/united-kingdom/london/8.jpg",
          "/work/travel-destination/united-kingdom/london/1.jpg",
          "/work/travel-destination/united-kingdom/london/2.jpg",
          "/work/travel-destination/united-kingdom/london/3.jpg",
          "/work/travel-destination/united-kingdom/london/4.jpg",
          "/work/travel-destination/united-kingdom/london/5.jpg",
          "/work/travel-destination/united-kingdom/london/6.jpg",
        ],
      },
      {
        name: "Seven Sisters",
        images: [
          "/work/travel-destination/united-kingdom/seven-sisters/1.jpg",
          "/work/travel-destination/united-kingdom/seven-sisters/2.jpg",
          "/work/travel-destination/united-kingdom/seven-sisters/3.jpg",
          "/work/travel-destination/united-kingdom/seven-sisters/4.jpg",
          "/work/travel-destination/united-kingdom/seven-sisters/5.jpg",
          "/work/travel-destination/united-kingdom/seven-sisters/6.jpg",
        ],
      },
      {
        name: "Oxford",
        images: [
          "/work/travel-destination/united-kingdom/oxford/1.jpg",
          "/work/travel-destination/united-kingdom/oxford/2.jpg",
          "/work/travel-destination/united-kingdom/oxford/3.jpg",
          "/work/travel-destination/united-kingdom/oxford/4.jpg",
          "/work/travel-destination/united-kingdom/oxford/5.jpg",
          "/work/travel-destination/united-kingdom/oxford/6.jpg",
          "/work/travel-destination/united-kingdom/oxford/7.jpg",
          "/work/travel-destination/united-kingdom/oxford/8.jpg",
        ],
      },
      {
        name: "Northern Ireland",
        images: [
          "/work/travel-destination/united-kingdom/northern-ireland/1.jpg",
          "/work/travel-destination/united-kingdom/northern-ireland/2.jpg",
          "/work/travel-destination/united-kingdom/northern-ireland/3.jpg",
          "/work/travel-destination/united-kingdom/northern-ireland/4.jpg",
          "/work/travel-destination/united-kingdom/northern-ireland/5.jpg",
          "/work/travel-destination/united-kingdom/northern-ireland/6.jpg",
        ],
      },
    ],
  },
  {
    slug: "united-states",
    title: "United States",
    coverImage: "/work/travel-destination/united-states/chicago/1.jpg",
    description: "Architectural grandeur and urban energy across Chicago, Detroit, and Boston.",
    areas: [
      {
        name: "Chicago",
        images: [
          "/work/travel-destination/united-states/chicago/2.jpg",
          "/work/travel-destination/united-states/chicago/3.jpg",
          "/work/travel-destination/united-states/chicago/4.jpg",
          "/work/travel-destination/united-states/chicago/5.jpg",
          "/work/travel-destination/united-states/chicago/6.jpg",
          "/work/travel-destination/united-states/chicago/7.jpg",
          "/work/travel-destination/united-states/chicago/8.jpg",
          "/work/travel-destination/united-states/chicago/9.jpg",
          "/work/travel-destination/united-states/chicago/10.jpg",
          "/work/travel-destination/united-states/chicago/11.jpg",
          "/work/travel-destination/united-states/chicago/12.jpg",
          "/work/travel-destination/united-states/chicago/13.jpg",
          "/work/travel-destination/united-states/chicago/14.jpg",
          "/work/travel-destination/united-states/chicago/15.jpg",
          "/work/travel-destination/united-states/chicago/16.jpg",
        ],
      },
      {
        name: "Detroit",
        images: [
          "/work/travel-destination/united-states/detroit/1.jpg",
          "/work/travel-destination/united-states/detroit/2.jpg",
          "/work/travel-destination/united-states/detroit/3.jpg",
          "/work/travel-destination/united-states/detroit/4.jpg",
          "/work/travel-destination/united-states/detroit/5.jpg",
          "/work/travel-destination/united-states/detroit/6.jpg",
          "/work/travel-destination/united-states/detroit/7.jpg",
          "/work/travel-destination/united-states/detroit/8.jpg",
          "/work/travel-destination/united-states/detroit/9.jpg",
        ],
      },
      {
        name: "Boston",
        images: [
          "/work/travel-destination/united-states/boston/1.jpg",
          "/work/travel-destination/united-states/boston/2.jpg",
          "/work/travel-destination/united-states/boston/3.jpg",
          "/work/travel-destination/united-states/boston/4.jpg",
          "/work/travel-destination/united-states/boston/5.jpg",
          "/work/travel-destination/united-states/boston/6.jpg",
        ],
      },
      {
        name: "Gardiner Museum",
        images: [
          "/work/architecture-interiors/gardiner-museum/1.jpg",
          "/work/architecture-interiors/gardiner-museum/2.jpg",
          "/work/architecture-interiors/gardiner-museum/3.jpg",
          "/work/architecture-interiors/gardiner-museum/4.jpg",
          "/work/architecture-interiors/gardiner-museum/5.jpg",
          "/work/architecture-interiors/gardiner-museum/6.jpg",
          "/work/architecture-interiors/gardiner-museum/7.jpg",
          "/work/architecture-interiors/gardiner-museum/8.jpg",
        ],
      },
    ],
  },
  {
    slug: "malaysia",
    title: "Malaysia",
    coverImage: "/work/travel-destination/malaysia/1.jpg",
    description: "Tropical light, vibrant culture, and lush landscapes across Malaysia.",
    areas: [
      {
        name: "Malaysia",
        images: [
          "/work/travel-destination/malaysia/2.jpg",
          "/work/travel-destination/malaysia/3.jpg",
          "/work/travel-destination/malaysia/4.jpg",
          "/work/travel-destination/malaysia/5.jpg",
          "/work/travel-destination/malaysia/6.jpg",
          "/work/travel-destination/malaysia/7.jpg",
          "/work/travel-destination/malaysia/8.jpg",
          "/work/travel-destination/malaysia/9.jpg",
          "/work/travel-destination/malaysia/10.jpg",
          "/work/travel-destination/malaysia/11.jpg",
          "/work/travel-destination/malaysia/12.jpg",
        ],
      },
    ],
  },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getTravelLocationBySlug(slug: string): TravelLocation | undefined {
  return travelLocations.find((l) => l.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return travelFeaturedProjects;
}

// Projects surfaced as "featured" on the home page
const travelFeaturedProjects: Project[] = [
  {
    slug: "symphony-of-movement",
    title: "A Symphony of Movement",
    description: "A short film shot across South Korea over a week, asking a simple question: what am I running from?",
    coverImage: "/featured/symphony-of-movement-card-poster.jpg",
    coverVideoDesktop: "/featured/symphony-of-movement-card-desktop.mp4",
    coverVideoMobile: "/featured/symphony-of-movement-card-mobile.mp4",
    coverPoster: "/featured/symphony-of-movement-card-poster.jpg",
    coverAlignBottom: true,
    images: [],
  },
  {
    slug: "rakkojae",
    title: "Rakkojae, Seoul",
    description: "A night in a hanok, and a tea ceremony revived from another century.",
    // Preview loop is 8s from 0:40 of the film
    coverImage: "/work/travel-destination/rakkojae/hero.jpg",
    coverVideoDesktop: "/featured/rakkojae-card-desktop.mp4",
    coverVideoMobile: "/featured/rakkojae-card-mobile-wide.mp4",
    coverPoster: "/featured/rakkojae-card-poster.jpg",
    images: [],
  },
  {
    slug: "insta360",
    title: "Insta360 Luna Ultra",
    description: "A product film for the Insta360 Luna Ultra, shot around Singapore’s Gardens by the Bay and Marina Bay.",
    // Preview loop is the first 8s of the film
    coverImage: "/featured/insta360-card-poster.jpg",
    coverVideoDesktop: "/featured/insta360-card-desktop.mp4",
    coverVideoMobile: "/featured/insta360-card-mobile.mp4",
    coverPoster: "/featured/insta360-card-poster.jpg",
    images: [],
  },
  {
    slug: "through-my-eyes",
    title: "Through My Eyes",
    description: "A short film stitched from moments across the places that have shaped how I see.",
    coverImage: "/featured/through-my-eyes-poster.jpg",
    coverVideoDesktop: "/featured/through-my-eyes-card-desktop.mp4",
    coverVideoMobile: "/featured/through-my-eyes-card-mobile.mp4",
    coverPoster: "/featured/through-my-eyes-poster.jpg",
    images: [],
  },
  {
    slug: "japan",
    title: "Japan",
    description: "A cinematic journey through Tokyo, Kyoto, Osaka, and Nara, capturing the contrast of tradition and modernity.",
    coverImage: "/work/travel-destination/japan/tokyo/4.jpg",
    images: [],
  },
  {
    slug: "chile",
    title: "Chile",
    description: "Glacial waters, jagged peaks, and the raw grandeur of Patagonia.",
    coverImage: "/work/travel-destination/chile/dsc08376.jpg",
    images: [],
  },
];
