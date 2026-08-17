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
  blessing?: string;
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
    "Shahid",
    "Family"
  ],
  hostSubtitle: "along with family & loved ones",
  blessing: "With immense gratitude to Almighty God — Thank God",

  event: {
    title: "House Warming Ceremony",
    date: "2026-08-23",
    time: "05:00 AM IST (Subh)",
    formattedDate: "Sunday, 23rd August 2026",
    timezone: "Asia/Kolkata",
    isoDateTime: "2026-08-23T05:00:00+05:30"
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
    whatsappNumber: "917736672046",
    customMessage: "Hello! Thank you for inviting me to your house-warming ceremony at HiLITE Residency. I would be happy to join you."
  },

  music: {
    enabled: true,
    url: "/audio/music.mp3",
    title: "Background Music"
  },

  gallery: [
    {
      id: "1",
      url: "/images/gallery-1.png",
      caption: "HiLITE Residency Aerial View",
      alt: "Aerial view of HiLITE Residency towers surrounded by lush greenery",
      aspectRatio: "portrait"
    },
    {
      id: "2",
      url: "/images/gallery-2.png",
      caption: "HiLITE City Township Night Vista",
      alt: "Panoramic illuminated night view of HiLITE City township and mall complex",
      aspectRatio: "landscape"
    },
    {
      id: "3",
      url: "/images/hi-lite-city-flat-for-sale-calicut.png",
      caption: "HiLITE City Residential Community",
      alt: "Panoramic architectural view of HiLITE City complex in Calicut",
      aspectRatio: "landscape"
    }
  ],

  meta: {
    title: "You're Invited — House Warming Ceremony | HiLITE Residency",
    description: "Join us as we celebrate the beginning of a beautiful new chapter in our new home at HiLITE Residency, Calicut.",
    ogImage: "/images/hero-bg.png"
  }
};
