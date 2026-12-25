import insideBar from '../assets/images/inside-bar.jpg';
import insideWindow from '../assets/images/inside-window.jpg';
import insideTables from '../assets/images/inside-tables.jpg';
import favSlateCups from '../assets/images/fav-slate-cups.jpg';
import favCroissant from '../assets/images/fav-croissant.jpg';
import favPourover from '../assets/images/fav-pourover.jpg';
import menuCoffee from '../assets/images/menu-coffee.jpg';
import menuCold from '../assets/images/menu-cold.jpg';
import menuPlates from '../assets/images/menu-plates.jpg';
import foodCupsCircle from '../assets/images/food-cups-circle.jpg';
import foodSourdough from '../assets/images/food-sourdough.jpg';
import foodIcedTall from '../assets/images/food-iced-tall.jpg';
import foodHands from '../assets/images/food-hands.jpg';
import outsideStreet from '../assets/images/outside-street.jpg';
import type { OpeningDay } from '../utils/hours';

export interface PhotoAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: string;
  /** Optional diet or allergen note in plain words — add only when verified by the cafe */
  dietNote?: string;
  /** Marks the 3 items featured on Home */
  houseFavourite?: boolean;
  favouritePhoto?: PhotoAsset;
}

export interface MenuCategory {
  id: string;
  title: string;
  photo: PhotoAsset;
  items: MenuItem[];
}

export interface StoryBlock {
  id: string;
  heading: string;
  body: string;
  photo: PhotoAsset;
}

export interface TimelineEntry {
  date: string;
  text: string;
}

export interface GalleryPhoto extends PhotoAsset {
  id: string;
  caption: string;
  spanClass: 'span-7' | 'span-5' | 'span-6' | 'span-4' | 'span-8' | 'span-12';
  rowClass?: 'row-tall' | 'row-mid' | 'row-wide';
  displayRatio: string;
  mobileWide?: boolean;
}

export interface GalleryGroup {
  id: 'inside' | 'food-and-drink' | 'outside';
  title: string;
  photos: GalleryPhoto[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

/**
 * Single source of truth for all cafe details.
 * Empty essentials render as short, clearly marked placeholders.
 * Optional items (diet/allergen notes, timeline dates, FAQs, footer Instagram)
 * stay omitted until real values are entered here.
 * Never invent prices, allergens, reviews, history, or awards.
 */
export const cafe = {
  // Essentials — replace bracketed placeholders with confirmed cafe details
  name: '[Cafe name]',
  headline: '[Cafe name], on the corner',
  tagline: '[One line on what makes this cafe worth visiting.]',
  cityPlaceholder: '[City]',
  /** IANA time zone once confirmed, e.g. "Europe/London" or "Asia/Kolkata" */
  timeZone: null as string | null,
  timeZonePlaceholder: '[Time zone]',

  address: '[Street address, City]',
  /** Full Google Maps URL once confirmed */
  mapsUrl: '',

  phone: '',
  phonePlaceholder: '[Phone number]',
  /** WhatsApp number with country code, e.g. "919876543210" */
  whatsappNumber: '',
  whatsappPlaceholder: '[WhatsApp number]',
  email: '',
  emailPlaceholder: '[Email address]',

  // Optional — footer hides Instagram until instagramUrl is set
  instagramUrl: '',
  instagramHandle: '',
  instagramPlaceholder: '[Instagram link]',

  currencyNote: 'Sample menu layout. Final items, prices, and currency to be added.',
  menuNotice: '[Currency]',
  galleryNotice: 'Sample photographs shown until photos of the cafe are added.',

  /**
   * 24-hour "HH:MM" open/close strings (or closed: true).
   * Setting open/close and timeZone activates live status and booking time checks.
   */
  hours: [
    { day: 'Monday', dayIndex: 1, open: null, close: null, placeholderLabel: '[Hours]' },
    { day: 'Tuesday', dayIndex: 2, open: null, close: null, placeholderLabel: '[Hours]' },
    { day: 'Wednesday', dayIndex: 3, open: null, close: null, placeholderLabel: '[Hours]' },
    { day: 'Thursday', dayIndex: 4, open: null, close: null, placeholderLabel: '[Hours]' },
    { day: 'Friday', dayIndex: 5, open: null, close: null, placeholderLabel: '[Hours]' },
    { day: 'Saturday', dayIndex: 6, open: null, close: null, placeholderLabel: '[Hours]' },
    { day: 'Sunday', dayIndex: 0, open: null, close: null, placeholderLabel: '[Hours]' },
  ] as OpeningDay[],

  /** Text-free daylight room photograph for the edge-to-edge Home hero */
  heroImage: {
    src: insideWindow,
    alt: 'Round wooden cafe table by glass windows with French press coffee pot, ceramic cups, and terracotta plant in daylight',
    width: 1400,
    height: 933,
    objectPosition: 'center 56%',
  } satisfies PhotoAsset,

  aboutPreview: {
    text: '[Two short sentences introducing the cafe, the people who run it, and the pace of the room.]',
    photo: {
      src: insideBar,
      alt: 'Espresso counter with wooden drawers, warm pendant bulbs, and shelves of cups behind the bar',
      width: 1400,
      height: 788,
      objectPosition: 'center 42%',
    },
  },

  /**
   * Replace sample names, descriptions, and [Price] placeholders.
   * Add dietNote only where verified by the cafe (plain words, no invented tags).
   */
  menu: [
    {
      id: 'coffee',
      title: 'Coffee',
      photo: {
        src: menuCoffee,
        alt: 'Overhead view of espresso portafilters, roasted beans, ground coffee, and a latte cup on wooden boards',
        width: 1400,
        height: 933,
        objectPosition: 'center 52%',
      },
      items: [
        {
          id: 'house-favourite-1',
          name: '[House favourite 1]',
          description: '[Short description]',
          price: '[Price]',
          houseFavourite: true,
          favouritePhoto: {
            src: favSlateCups,
            alt: 'Slate-blue ceramic cups with latte art on a dark wooden table beside greenery',
            width: 1400,
            height: 2100,
            objectPosition: 'center 76%',
          },
        },
        {
          id: 'house-favourite-2',
          name: '[House favourite 2]',
          description: '[Short description]',
          price: '[Price]',
          houseFavourite: true,
          favouritePhoto: {
            src: favPourover,
            alt: 'Hand-pouring water from a gooseneck kettle into a glass pour-over coffee carafe',
            width: 1400,
            height: 933,
            objectPosition: 'center 46%',
          },
        },
        {
          id: 'coffee-item-3',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
        {
          id: 'coffee-item-4',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
      ],
    },
    {
      id: 'cold-drinks',
      title: 'Cold drinks and tea',
      photo: {
        src: menuCold,
        alt: 'Clear glass of iced coffee swirling with milk on a stone counter',
        width: 1400,
        height: 935,
        objectPosition: 'center 44%',
      },
      items: [
        {
          id: 'cold-item-1',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
        {
          id: 'cold-item-2',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
        {
          id: 'cold-item-3',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
      ],
    },
    {
      id: 'bakery',
      title: 'Bakery',
      photo: {
        src: favCroissant,
        alt: 'Flaky golden croissants resting on a dark slate board',
        width: 1400,
        height: 1120,
        objectPosition: 'center 68%',
      },
      items: [
        {
          id: 'house-favourite-3',
          name: '[House favourite 3]',
          description: '[Short description]',
          price: '[Price]',
          houseFavourite: true,
          favouritePhoto: {
            src: favCroissant,
            alt: 'Flaky golden croissants resting on a dark slate board',
            width: 1400,
            height: 1120,
            objectPosition: 'center 66%',
          },
        },
        {
          id: 'bakery-item-2',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
        {
          id: 'bakery-item-3',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
      ],
    },
    {
      id: 'small-plates',
      title: 'Small plates',
      photo: {
        src: menuPlates,
        alt: 'Toasted sourdough topped with avocado and a fried egg on a white ceramic plate',
        width: 1400,
        height: 1400,
        objectPosition: 'center 46%',
      },
      items: [
        {
          id: 'plate-item-1',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
        {
          id: 'plate-item-2',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
        {
          id: 'plate-item-3',
          name: '[Menu item]',
          description: '[Short description]',
          price: '[Price]',
        },
      ],
    },
  ] as MenuCategory[],

  about: {
    intro: '[One sentence introducing the cafe and the street it sits on.]',
    storyBlocks: [
      {
        id: 'story-1',
        heading: '[Story heading]',
        body: '[Short paragraph about how the cafe came together. Replace with real details only.]',
        photo: {
          src: insideBar,
          alt: 'Espresso counter with wooden drawers, warm pendant bulbs, and shelves behind the machine',
          width: 1400,
          height: 788,
        },
      },
      {
        id: 'story-2',
        heading: '[Story heading]',
        body: '[Short paragraph about the room, seating, light, and daily pace visitors can expect.]',
        photo: {
          src: insideTables,
          alt: 'Long wooden tables beside tall windows inside a daylight cafe',
          width: 1600,
          height: 1067,
        },
      },
    ] as StoryBlock[],
    people: '[Who runs the cafe.]',
    special: '[What makes it different — e.g. roasting, baking schedule, seating, or Wi-Fi.]',
    /** Add timeline entries only when real dates are confirmed. */
    timeline: [] as TimelineEntry[],
  },

  galleryGroups: [
    {
      id: 'inside',
      title: 'Inside',
      photos: [
        {
          id: 'g-inside-1',
          src: insideWindow,
          alt: 'Round window table with French press coffee pot and ceramic cups in natural light',
          width: 1400,
          height: 933,
          caption: 'Window table',
          spanClass: 'span-7',
          rowClass: 'row-mid',
          displayRatio: '4 / 3',
          mobileWide: true,
        },
        {
          id: 'g-inside-2',
          src: insideBar,
          alt: 'Espresso bar counter with wooden drawers and warm pendant lights',
          width: 1400,
          height: 788,
          caption: 'Coffee bar',
          spanClass: 'span-5',
          rowClass: 'row-mid',
          displayRatio: '4 / 3',
        },
        {
          id: 'g-inside-3',
          src: insideTables,
          alt: 'Long wooden tables beside tall windows inside a cafe',
          width: 1600,
          height: 1067,
          caption: 'Main tables',
          spanClass: 'span-12',
          rowClass: 'row-wide',
          displayRatio: '16 / 10',
          mobileWide: true,
        },
      ],
    },
    {
      id: 'food-and-drink',
      title: 'Food and drink',
      photos: [
        {
          id: 'g-food-1',
          src: foodCupsCircle,
          alt: 'Eight stoneware cups showing coffee from dark espresso to steamed milk on concrete',
          width: 1400,
          height: 2100,
          caption: 'Espresso to milk',
          spanClass: 'span-4',
          rowClass: 'row-tall',
          displayRatio: '3 / 4',
        },
        {
          id: 'g-food-2',
          src: favPourover,
          alt: 'Pour-over filter coffee brewing into a glass carafe by a window',
          width: 1400,
          height: 933,
          caption: 'Hand-poured filter',
          spanClass: 'span-8',
          rowClass: 'row-tall',
          displayRatio: '4 / 3',
        },
        {
          id: 'g-food-3',
          src: foodHands,
          alt: 'Overhead view of ceramic latte cups and iced coffee above a wooden table',
          width: 1400,
          height: 933,
          caption: 'Morning table',
          spanClass: 'span-6',
          rowClass: 'row-mid',
          displayRatio: '4 / 3',
          mobileWide: true,
        },
        {
          id: 'g-food-4',
          src: foodSourdough,
          alt: 'Crusty sourdough loaves on a wooden table',
          width: 1400,
          height: 931,
          caption: 'Sourdough loaves',
          spanClass: 'span-6',
          rowClass: 'row-mid',
          displayRatio: '4 / 3',
        },
        {
          id: 'g-food-5',
          src: favCroissant,
          alt: 'Flaky croissants on a dark slate board',
          width: 1400,
          height: 1120,
          caption: 'Morning pastry',
          spanClass: 'span-8',
          rowClass: 'row-tall',
          displayRatio: '4 / 3',
        },
        {
          id: 'g-food-6',
          src: foodIcedTall,
          alt: 'Iced coffee swirling with milk in a tall glass on a wooden counter',
          width: 1400,
          height: 2100,
          caption: 'Iced coffee',
          spanClass: 'span-4',
          rowClass: 'row-tall',
          displayRatio: '3 / 4',
        },
      ],
    },
    {
      id: 'outside',
      title: 'Outside',
      photos: [
        {
          id: 'g-outside-1',
          src: outsideStreet,
          alt: 'Outdoor cafe tables and chairs along a stone pavement',
          width: 1400,
          height: 933,
          caption: 'Street seating',
          spanClass: 'span-12',
          rowClass: 'row-wide',
          displayRatio: '16 / 10',
          mobileWide: true,
        },
      ],
    },
  ] as GalleryGroup[],

  /**
   * Common questions — populate only with verified answers
   * (Wi-Fi, parking, group seating, pets, payment methods).
   * Omitted cleanly while empty.
   */
  faqs: [] as FaqEntry[],
};

export interface HouseFavouriteCard {
  id: string;
  name: string;
  price: string;
  categoryId: string;
  photo: PhotoAsset;
}

export function getHouseFavourites(): HouseFavouriteCard[] {
  const found: HouseFavouriteCard[] = [];
  for (const category of cafe.menu) {
    for (const item of category.items) {
      if (item.houseFavourite && item.favouritePhoto) {
        found.push({
          id: item.id,
          name: item.name,
          price: item.price,
          categoryId: category.id,
          photo: item.favouritePhoto,
        });
      }
    }
  }
  return found.slice(0, 3);
}

export function getGalleryPhotos(): GalleryPhoto[] {
  return cafe.galleryGroups.flatMap((group) => group.photos);
}
