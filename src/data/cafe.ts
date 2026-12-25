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
  /** Optional diet or allergen note in plain words — keep accurate before publishing */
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

export interface FounderEntry {
  name: string;
  role: string;
  note: string;
}

export interface HighlightEntry {
  title: string;
  detail: string;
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
 * Currently populated with fictional DEMO data for previewing the live layout.
 * Replace every field (and the sample photos in src/assets/images/) with
 * real, verified cafe details before publishing.
 */
export const cafe = {
  name: 'Alder',
  headline: 'Coffee, bread, and morning light',
  tagline: 'An independent coffee room and morning bakery on 12th Main, Indiranagar.',
  cityPlaceholder: 'Bengaluru, IST',
  timeZone: 'Asia/Kolkata' as string | null,
  timeZonePlaceholder: 'Asia/Kolkata',

  address: '14, 12th Main Road, Indiranagar, Bengaluru 560038',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12th+Main+Road+Indiranagar+Bengaluru',

  // Fictional demo contact details (.example domain per RFC 2606)
  phone: '+91 80 0000 0142',
  phonePlaceholder: '+91 80 0000 0142',
  whatsappNumber: '918000000142',
  whatsappPlaceholder: '+91 80 0000 0142',
  email: 'hello@aldercafe.example',
  emailPlaceholder: 'hello@aldercafe.example',

  instagramUrl: 'https://instagram.com/aldercafe.example',
  instagramHandle: '@aldercafe.example',
  instagramPlaceholder: '@aldercafe.example',

  currencyNote: 'All prices are in Indian rupees (₹), inclusive of tax.',
  menuNotice: 'Menu prices in ₹',
  galleryNotice: 'Inside the room, across the counter, and out on the pavement.',

  hours: [
    { day: 'Monday', dayIndex: 1, open: null, close: null, closed: true },
    { day: 'Tuesday', dayIndex: 2, open: '08:00', close: '19:00' },
    { day: 'Wednesday', dayIndex: 3, open: '08:00', close: '19:00' },
    { day: 'Thursday', dayIndex: 4, open: '08:00', close: '19:00' },
    { day: 'Friday', dayIndex: 5, open: '08:00', close: '19:00' },
    { day: 'Saturday', dayIndex: 6, open: '08:30', close: '20:00' },
    { day: 'Sunday', dayIndex: 0, open: '08:30', close: '20:00' },
  ] as OpeningDay[],

  heroImage: {
    src: insideWindow,
    alt: 'Round wooden cafe table by glass windows with French press coffee pot, ceramic cups, and terracotta plant in daylight',
    width: 1400,
    height: 933,
    objectPosition: 'center 56%',
  } satisfies PhotoAsset,

  aboutPreview: {
    text: 'Run by Ananya Rao and Kabir Mehta on 12th Main. Small-batch espresso, hand-poured filter coffee, and sourdough baked before the doors open.',
    photo: {
      src: insideBar,
      alt: 'Espresso counter with wooden drawers, warm pendant bulbs, and shelves of cups behind the bar',
      width: 1400,
      height: 788,
      objectPosition: 'center 42%',
    },
  },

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
          id: 'flat-white',
          name: 'Flat white',
          description: 'Double espresso with lightly textured whole milk.',
          price: '₹240',
          dietNote: 'Contains dairy; oat milk available',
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
          id: 'hand-poured-filter',
          name: 'Hand-poured filter',
          description: 'Washed single origin brewed to order through paper.',
          price: '₹260',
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
          id: 'double-espresso',
          name: 'Double espresso',
          description: 'Short 40 ml extraction from our house medium roast.',
          price: '₹180',
        },
        {
          id: 'long-black',
          name: 'Long black',
          description: 'Double espresso lengthened over hot filtered water.',
          price: '₹200',
        },
        {
          id: 'cortado',
          name: 'Cortado',
          description: 'Double espresso balanced with a short pour of warm milk.',
          price: '₹220',
          dietNote: 'Contains dairy',
        },
        {
          id: 'cappuccino',
          name: 'Cappuccino',
          description: 'Equal parts espresso, steamed milk, and soft microfoam.',
          price: '₹240',
          dietNote: 'Contains dairy',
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
          id: 'iced-latte',
          name: 'Iced latte',
          description: 'Double espresso poured over ice and chilled milk.',
          price: '₹260',
          dietNote: 'Contains dairy',
        },
        {
          id: 'cold-brew',
          name: 'Cold brew',
          description: 'Coarse-ground beans steeped cold for 16 hours and served black over ice.',
          price: '₹250',
        },
        {
          id: 'iced-pour-over',
          name: 'Iced pour-over',
          description: 'Bright filter coffee brewed directly onto ice to keep aromatics intact.',
          price: '₹270',
        },
        {
          id: 'darjeeling-tea',
          name: 'Whole-leaf Darjeeling',
          description: 'First-flush black tea steeped loose in a glass pot.',
          price: '₹210',
        },
        {
          id: 'ginger-mint-tea',
          name: 'Mint and ginger infusion',
          description: 'Caffeine-free steep with crushed ginger and garden mint.',
          price: '₹190',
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
          id: 'butter-croissant',
          name: 'Butter croissant',
          description: 'Laminated over three days and baked each morning until crisp.',
          price: '₹210',
          dietNote: 'Contains gluten and dairy',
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
          id: 'cardamom-knot',
          name: 'Cardamom knot',
          description: 'Soft enriched dough twisted with freshly cracked green cardamom.',
          price: '₹220',
          dietNote: 'Contains gluten, dairy, and egg',
        },
        {
          id: 'sourdough-slice',
          name: 'Sourdough toast and butter',
          description: 'Thick toasted country slice with cultured butter and seasonal jam.',
          price: '₹230',
          dietNote: 'Contains gluten and dairy',
        },
        {
          id: 'banana-walnut-cake',
          name: 'Banana walnut cake',
          description: 'Loaf slice made with ripe banana, brown sugar, and toasted walnuts.',
          price: '₹240',
          dietNote: 'Contains gluten, egg, dairy, and tree nuts',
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
          id: 'avocado-egg-toast',
          name: 'Avocado and egg on sourdough',
          description: 'Crushed avocado, fried egg, and chilli flakes on toasted country bread.',
          price: '₹380',
          dietNote: 'Contains gluten and egg',
        },
        {
          id: 'ricotta-fig-toast',
          name: 'Whipped ricotta toast',
          description: 'House ricotta, sliced figs, black pepper, and olive oil on sourdough.',
          price: '₹390',
          dietNote: 'Contains gluten and dairy',
        },
        {
          id: 'tomato-soup',
          name: 'Roasted tomato soup',
          description: 'Slow-roasted tomato and herb soup served hot with toasted sourdough.',
          price: '₹340',
          dietNote: 'Contains gluten',
        },
        {
          id: 'soft-boiled-eggs',
          name: 'Soft-boiled eggs and soldiers',
          description: 'Two six-minute eggs with flaky salt and buttered toast strips.',
          price: '₹290',
          dietNote: 'Contains gluten, egg, and dairy',
        },
      ],
    },
  ] as MenuCategory[],

  about: {
    intro: 'A daylight coffee room and morning bakery on 12th Main, built for unhurried mornings.',
    storyBlocks: [
      {
        id: 'story-1',
        heading: 'Built around a long timber bar',
        body: 'When we took over the narrow ground-floor space off 12th Main, the first decision was to strip back the false ceiling and bring in the daylight. Everything inside stays plain: pale oak tables, white-painted brick, and stoneware thrown a few streets away.',
        photo: {
          src: insideBar,
          alt: 'Espresso counter with wooden drawers, warm pendant bulbs, and shelves behind the machine',
          width: 1400,
          height: 788,
        },
      },
      {
        id: 'story-2',
        heading: 'Morning coffee, afternoon quiet',
        body: 'Doors open at eight for early walkers, reading, and takeaway cups. By mid-morning the long tables fill with neighbours sharing sourdough and filter pots, and by four the room settles into a softer pace until close.',
        photo: {
          src: insideTables,
          alt: 'Long wooden tables beside tall windows inside a daylight cafe',
          width: 1600,
          height: 1067,
        },
      },
    ] as StoryBlock[],
    people:
      'Alder is run by Ananya Rao, who leads the coffee bar and roasting schedule, and Kabir Mehta, who oversees the morning bakery and kitchen. Most weekdays you will find both behind the counter.',
    founders: [
      {
        name: 'Ananya Rao',
        role: 'Coffee bar and roasting',
        note: 'Sources seasonal washed lots, manages weekly small-batch roasting, and leads the espresso bar.',
      },
      {
        name: 'Kabir Mehta',
        role: 'Bakery and kitchen',
        note: 'Runs the morning sourdough and pastry bake before opening and shapes the short seasonal plate menu.',
      },
    ] as FounderEntry[],
    special:
      'We roast small batches once a week, bake every croissant and sourdough loaf before opening, and keep the room free of loud music. Free Wi-Fi runs along the back oak table, while front window seats stay laptop-free on weekends.',
    highlights: [
      {
        title: 'Weekly roasting',
        detail: 'Small batches roasted once a week for espresso and paper-filtered pour-over.',
      },
      {
        title: 'Morning bake',
        detail: 'Croissants, cardamom knots, and country sourdough baked on site before 8am.',
      },
      {
        title: 'Calm room',
        detail: 'Daylight seating without loud music, built for conversation and unhurried reading.',
      },
      {
        title: 'Wi-Fi policy',
        detail: 'Free Wi-Fi and sockets along the back oak bench; window seats stay laptop-free on weekends.',
      },
    ] as HighlightEntry[],
    leadPhoto: {
      src: favSlateCups,
      alt: 'Slate-blue ceramic cups with latte art arranged on a wooden table beside greenery',
      width: 1400,
      height: 2100,
      objectPosition: 'center 72%',
    } satisfies PhotoAsset,
    locationPhoto: {
      src: outsideStreet,
      alt: 'Outdoor cafe tables and chairs along the pavement beside the storefront',
      width: 1400,
      height: 933,
    } satisfies PhotoAsset,
    timeline: [
      { date: '2022', text: 'First weekend pour-over bar hosted inside a neighbouring bookshop.' },
      { date: '2023', text: 'Signed the lease on 12th Main and fitted out the timber bar and windows.' },
      { date: '2024', text: 'Opened Alder with espresso, filter coffee, and a short morning bake.' },
      { date: '2025', text: 'Added a dedicated bread oven and weekend small-plates service.' },
    ] as TimelineEntry[],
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

  faqs: [
    {
      question: 'Do you have Wi-Fi and power sockets?',
      answer:
        'Yes. Free Wi-Fi and wall sockets sit along the back oak bench. On Saturdays and Sundays we keep the front window tables laptop-free.',
    },
    {
      question: 'Is there parking nearby?',
      answer:
        'Street parking is available along the side lane off 12th Main. Two-wheeler bays sit beside the corner entrance.',
    },
    {
      question: 'Can we book for a small celebration or group?',
      answer:
        'Yes. Tables for up to eight guests can be requested using the form above. For groups between nine and twenty, call or email us a couple of days ahead.',
    },
    {
      question: 'Are pets welcome?',
      answer: 'Well-behaved dogs on a lead are welcome at the outdoor tables along the pavement.',
    },
    {
      question: 'Which payment methods do you accept?',
      answer: 'We accept UPI, debit and credit cards, and cash at the counter.',
    },
  ] as FaqEntry[],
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
