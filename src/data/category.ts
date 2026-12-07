
import {
  Tent,
  Footprints,
  Shirt,
  Lightbulb,
  Telescope,
  BedDouble,
  Backpack,
  CookingPot,
  ShieldCheck,
  Table,
  Armchair,
  Trees,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface Category {
  id: number;
  title: string;
  slug: string;
  icon: LucideIcon;
  children?: Category[];
}

export const categories: Category[] = [
  {
    id: 1,
    title: "چادر",
    slug: "tents",
    icon: Tent,
    children: [
      {
        id: 11,
        title: "چادر کوهنوردی",
        slug: "mountain-tents",
        icon: Tent,
        children: [
          { id: 111, title: "چادر دو نفره", slug: "two-person-tents", icon: Tent },
          { id: 112, title: "چادر چهار فصل", slug: "four-season-tents", icon: Tent },
        ],
      },
      {
        id: 12,
        title: "چادر کمپینگ",
        slug: "camping-tents",
        icon: Tent,
        children: [
          { id: 121, title: "چادر خانوادگی", slug: "family-tents", icon: Tent },
          { id: 122, title: "چادر مسافرتی", slug: "travel-tents", icon: Tent },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "کفش",
    slug: "shoes",
    icon: Footprints,
    children: [
      {
        id: 21,
        title: "کفش کوهنوردی",
        slug: "hiking-shoes",
        icon: Footprints,
        children: [
          { id: 211, title: "کفش سبک", slug: "light-hiking-shoes", icon: Footprints },
          { id: 212, title: "کفش نیمه سنگین", slug: "midweight-hiking-shoes", icon: Footprints },
          { id: 213, title: "کفش سنگین", slug: "heavy-hiking-shoes", icon: Footprints },
        ],
      },
      {
        id: 22,
        title: "کفش صخره‌نوردی",
        slug: "climbing-shoes",
        icon: Footprints,
        children: [
          { id: 221, title: "کفش مبتدی", slug: "beginner-climbing-shoes", icon: Footprints },
          { id: 222, title: "کفش حرفه‌ای", slug: "advanced-climbing-shoes", icon: Footprints },
        ],
      },
      {
        id: 23,
        title: "کفش طبیعت‌گردی",
        slug: "trekking-shoes",
        icon: Footprints,
      },
    ],
  },
  {
    id: 3,
    title: "لباس",
    slug: "clothing",
    icon: Shirt,
    children: [
      {
        id: 31,
        title: "کاپشن",
        slug: "jackets",
        icon: Shirt,
        children: [
          { id: 311, title: "کاپشن پر", slug: "down-jackets", icon: Shirt },
          { id: 312, title: "کاپشن ضدآب", slug: "waterproof-jackets", icon: Shirt },
        ],
      },
      {
        id: 32,
        title: "شلوار کوهنوردی",
        slug: "hiking-pants",
        icon: Shirt,
      },
      {
        id: 33,
        title: "دستکش و کلاه",
        slug: "gloves-hats",
        icon: Shirt,
      },
    ],
  },
  {
    id: 4,
    title: "تجهیزات کمپینگ",
    slug: "camping-equipment",
    icon: Trees,
  },
  {
    id: 5,
    title: "چراغ قوه",
    slug: "flashlights",
    icon: Lightbulb,
  },
  {
    id: 6,
    title: "تلسکوپ",
    slug: "telescopes",
    icon: Telescope,
  },
  {
    id: 7,
    title: "کیسه خواب",
    slug: "sleeping-bags",
    icon: BedDouble,
  },
  {
    id: 8,
    title: "کوله پشتی",
    slug: "backpacks",
    icon: Backpack,
  },
  {
    id: 9,
    title: "لوازم آشپزی",
    slug: "cooking",
    icon: CookingPot,
  },
  {
    id: 10,
    title: "لوازم ایمنی",
    slug: "safety",
    icon: ShieldCheck,
  },
  {
    id: 11,
    title: "میز کمپینگ",
    slug: "camping-tables",
    icon: Table,
  },
  {
    id: 12,
    title: "صندلی کمپینگ",
    slug: "camping-chairs",
    icon: Armchair,
  },
];
