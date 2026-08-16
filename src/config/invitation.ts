export interface HostConfig {
  name: string;
  relation?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  alt: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square';
}

export interface InvitationConfig {
  hosts: string[];
  hostSubtitle?: string;
  event: {
    title: string;
    date: string; // ISO format: YYYY-MM-DD
    time: string;
    formattedDate: string;
    timezone: string;
    isoDateTime: string; // e.g. "2026-09-12T09:30:00+05:30"
  };
  venue: {
    name: string;
    tower: string;
    apartment: string;
    development: string;
    city: string;
    state: string;
    country: string;
    postalCode?: string;
    mapsUrl: string;
    fullAddress: string;
  };
  rsvp: {
    whatsappNumber: string;
    customMessage?: string;
  };
  music: {
    enabled: boolean;
    url: string;
    title?: string;
  };
  gallery: GalleryItem[];
  meta: {
    title: string;
    description: string;
    ogImage?: string;
  };
}

export const invitation: InvitationConfig = {
  hosts: [
    "Madhavan Nair",
    "Lekshmi Nair"
  ],
  hostSubtitle: "along with our children Ananya & Siddharth",

  event: {
    title: "House Warming Ceremony",
    date: "2026-09-12",
    time: "09:30 AM – 01:00 PM IST",
    formattedDate: "Saturday, 12th September 2026",
    timezone: "Asia/Kolkata",
    isoDateTime: "2026-09-12T09:30:00+05:30"
  },

  venue: {
    name: "HiLITE Residency",
    tower: "Tower 2",
    apartment: "19 E",
    development: "HiLITE City",
    city: "Calicut",
    state: "Kerala",
    country: "India",
    postalCode: "673014",
    mapsUrl: "https://maps.google.com/?q=HiLITE+Residency+Tower+2+Calicut+Kerala",
    fullAddress: "HiLITE Residency, Tower 2 · 19 E, HiLITE City, Thondayad Bypass, Calicut, Kerala 673014"
  },

  rsvp: {
    whatsappNumber: "919847000000",
    customMessage: "Hello! Thank you for inviting me to your house-warming ceremony at HiLITE Residency. I would be happy to join you."
  },

  music: {
    enabled: true,
    url: "https://assets.mixkit.co/music/preview/mixkit-ambient-piano-and-strings-1076.mp3",
    title: "Cinematic Sanctuary"
  },

  gallery: [
    {
      id: "1",
      url: "/images/gallery-1.jpg",
      caption: "Living Space & Natural Sanctuary",
      alt: "Modern architectural living room with warm wood and ivory textures",
      aspectRatio: "portrait"
    },
    {
      id: "2",
      url: "/images/gallery-2.jpg",
      caption: "Balcony Vista Over Calicut",
      alt: "Panoramic balcony view from HiLITE Residency Tower 2",
      aspectRatio: "landscape"
    },
    {
      id: "3",
      url: "/images/gallery-3.jpg",
      caption: "Artisanal Wooden Accents",
      alt: "Minimalist teak wood dining and craft detail",
      aspectRatio: "square"
    },
    {
      id: "4",
      url: "/images/gallery-4.jpg",
      caption: "Serene Courtyard Light",
      alt: "Warm golden sunlight illuminating ivory walls",
      aspectRatio: "portrait"
    }
  ],

  meta: {
    title: "You're Invited — House Warming Ceremony | HiLITE Residency",
    description: "Join us as we celebrate the beginning of a beautiful new chapter in our new home at HiLITE Residency, Calicut.",
    ogImage: "/images/hero-bg.jpg"
  }
};
