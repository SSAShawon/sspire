import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Armchair,
  Bike,
  Cable,
  Dumbbell,
  Grid2X2,
  PanelsTopLeft,
} from "lucide-react";

export type FitAccent = "cyan" | "orange" | "violet";

export interface FitEquipmentItem {
  id: string;
  name: string;
  quantity?: string;
  description: string;
  icon: LucideIcon;
  accent: FitAccent;
}

export const FIT_EQUIPMENT: FitEquipmentItem[] = [
  {
    id: "treadmill",
    name: "Treadmill",
    quantity: "2 units",
    description: "Two cardio stations for warm-ups and steady runs.",
    icon: Activity,
    accent: "cyan",
  },
  {
    id: "exercise-bike",
    name: "Exercise Bike",
    quantity: "1 unit",
    description: "A compact cycle station for low-impact cardio sessions.",
    icon: Bike,
    accent: "orange",
  },
  {
    id: "dumbbell-rack",
    name: "Dumbbell Rack",
    quantity: "Multiple weight options",
    description: "A range of dumbbells for focused strength work.",
    icon: Dumbbell,
    accent: "violet",
  },
  {
    id: "adjustable-bench",
    name: "Adjustable Workout Bench",
    quantity: "1 unit",
    description: "An adjustable bench for a variety of strength exercises.",
    icon: Armchair,
    accent: "cyan",
  },
  {
    id: "strength-machine",
    name: "Multi-functional Strength Machine",
    quantity: "1 unit",
    description: "A versatile station for guided strength training.",
    icon: Cable,
    accent: "orange",
  },
  {
    id: "wall-mirrors",
    name: "Wall Mirrors",
    description: "Check your form as you move through each exercise.",
    icon: PanelsTopLeft,
    accent: "violet",
  },
  {
    id: "rubber-flooring",
    name: "Professional Rubber Gym Flooring",
    description: "A dedicated rubber-floored surface for workouts.",
    icon: Grid2X2,
    accent: "cyan",
  },
];

export interface EatsMenuItem {
  name: string;
  description: string;
  price: number;
}

export interface EatsMenuCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: FitAccent;
  items: EatsMenuItem[];
}

export const EATS_MENU_CATEGORIES: EatsMenuCategory[] = [
  {
    id: "burgers-fast-food",
    name: "Burgers & Fast Food",
    description: "Quick favourites for a break between matches.",
    image: "/images/eats/burgers-and-fast-food.jpg",
    imageAlt: "Illustrative chicken burger served in a gaming cafe setting",
    accent: "orange",
    items: [
      {
        name: "Classic Chicken Burger",
        description: "A classic chicken burger for a satisfying break between games.",
        price: 220,
      },
      {
        name: "Cheese Burger",
        description: "A familiar burger with a cheesy finish.",
        price: 260,
      },
      {
        name: "Personal Pizza",
        description: "A personal-sized pizza for a quick meal between rounds.",
        price: 280,
      },
      {
        name: "French Fries",
        description: "A crisp, easy-to-share snack for your next session.",
        price: 120,
      },
    ],
  },
  {
    id: "snacks-meals",
    name: "Snacks & Meals",
    description: "Light bites and filling plates for longer sessions.",
    image: "/images/eats/snacks-and-meals.jpg",
    imageAlt: "Illustrative grilled chicken sandwich on a dark cafe plate",
    accent: "violet",
    items: [
      {
        name: "Chicken Sandwich",
        description: "A simple chicken sandwich for a quick pause from play.",
        price: 160,
      },
      {
        name: "Nachos",
        description: "A crunchy snack to enjoy between matches.",
        price: 180,
      },
      {
        name: "Chicken Salad",
        description: "A lighter chicken option during a long gaming session.",
        price: 180,
      },
      {
        name: "Grilled Chicken Meal",
        description: "A filling grilled chicken meal for a proper break.",
        price: 280,
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    description: "Hot and chilled options to refresh between rounds.",
    image: "/images/eats/drinks.jpg",
    imageAlt: "Illustrative hot coffee and iced coffee on a cafe counter",
    accent: "cyan",
    items: [
      {
        name: "Hot Coffee",
        description: "A warm cup for a reset between matches.",
        price: 120,
      },
      {
        name: "Cold Coffee",
        description: "Chilled coffee for a cool pause in your session.",
        price: 150,
      },
      {
        name: "Fresh Juice",
        description: "A refreshing juice for a quick break.",
        price: 100,
      },
      {
        name: "Milkshake",
        description: "A smooth, chilled treat between rounds.",
        price: 180,
      },
      {
        name: "Soft Drinks",
        description: "A cold soft drink to enjoy with your food.",
        price: 50,
      },
    ],
  },
];
