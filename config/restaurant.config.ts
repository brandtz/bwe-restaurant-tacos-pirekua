/**
 * Restaurant Configuration — THE ONLY FILE CHANGED PER CLIENT.
 *
 * Each cloned tenant repo replaces this file with their values. The rest of
 * the codebase reads from here through `@/lib/theme.ts` and `@/lib/config.ts`.
 *
 * Defaults below are Tacos Pirekua, which is the seed brand for the template.
 */

export type RestaurantConfig = typeof restaurantConfig

export const restaurantConfig = {
  // ---------- Identity ----------
  restaurantId: 'tacos-pirekua',
  name: 'Tacos Pirekua',
  tagline: 'Authentic Mexican Flavor',
  apiBaseUrl:
    (typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_API_BASE_URL) ||
    'https://api.bweplatform.com',
  stripePublishableKey:
    (typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY) || '',

  // ---------- Branding ----------
  theme: {
    primary: '#D4941A',
    secondary: '#E05A42',
    accent: '#2B4B8C',
    background: '#FDF6EC',
    surface: '#FFFFFF',
    surfaceAlt: '#FFF3DC',
    border: '#E8D5B0',
    success: '#3A7D44',
    error: '#C0392B',
    warning: '#E67E22',
    text: {
      primary: '#1C1C1C',
      secondary: '#6B5C47',
      muted: '#9C8A70',
      inverse: '#FFFFFF',
    },
    fonts: {
      display: 'Fraunces',
      body: 'Inter',
    },
    decorative: {
      useSunMotif: true,
      useButterflyAccents: true,
      heroPattern: 'papel-picado' as const,
    },
  },

  // ---------- Assets ----------
  assets: {
    logo: 'https://cdn.bweassets.com/tacos-pirekua/logo.png',
    splashImage: 'https://cdn.bweassets.com/tacos-pirekua/splash.png',
    heroImage: 'https://cdn.bweassets.com/tacos-pirekua/hero.jpg',
    appIcon: 'https://cdn.bweassets.com/tacos-pirekua/icon.png',
    wordmark: 'https://cdn.bweassets.com/tacos-pirekua/wordmark.svg',
  },

  // ---------- Features ----------
  features: {
    onlineOrdering: true,
    guestCheckout: true,
    savedOrders: true,
    orderTracking: true,
    loyaltyProgram: false,
    delivery: false,
    tableOrdering: false,
    catering: false,
  },

  // ---------- Ordering rules ----------
  ordering: {
    minLeadTimeMinutes: 15,
    maxAdvanceOrderDays: 1,
    pickupInstructions: 'Show your order confirmation at the counter.',
    closedMessage: "We're currently closed. Check our hours below.",
  },

  // ---------- Location ----------
  location: {
    address: '',
    city: 'Springfield',
    state: 'OR',
    zip: '',
    phone: '',
    googleMapsUrl: '',
  },

  // ---------- Hours (24h, local time per timezone) ----------
  hours: {
    mon: { open: '10:00', close: '21:00' },
    tue: { open: '10:00', close: '21:00' },
    wed: { open: '10:00', close: '21:00' },
    thu: { open: '10:00', close: '21:00' },
    fri: { open: '10:00', close: '22:00' },
    sat: { open: '10:00', close: '22:00' },
    sun: { open: '11:00', close: '20:00' },
  } as const,

  // ---------- App Store ----------
  appStore: {
    iosAppId: '',
    androidPackage: 'com.bweplatform.tacospirekua',
    appName: 'Tacos Pirekua',
    appStoreDescription:
      'Order authentic Mexican food for pickup from Tacos Pirekua in Springfield, OR. Fresh tacos, burritos, tamales, and more — skip the line and order ahead.',
  },
} as const
