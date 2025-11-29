import type { Case } from "@shared/schema";

export const CASES: Case[] = [
  {
    id: "little-boxes",
    name: "Маленькие ящики",
    price: 100,
    rarity: "epic",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Рулетка",
    drops: [
      { name: "Neon AK", chance: 24, rarity: "epic" },
      { name: "Neon LR", chance: 22, rarity: "rare" },
      { name: "Neon M39", chance: 30, rarity: "common" },
      { name: "Legendary Neon", chance: 24, rarity: "legendary" },
    ],
  },
  {
    id: "home-hearth",
    name: "Домашний очаг",
    price: 150,
    rarity: "rare",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Рулетка",
    drops: [
      { name: "Cozy Shotgun", chance: 30, rarity: "common" },
      { name: "Fireplace AK", chance: 28, rarity: "rare" },
      { name: "Warm Thompson", chance: 26, rarity: "epic" },
      { name: "Home M249", chance: 16, rarity: "legendary" },
    ],
  },
  {
    id: "storage",
    name: "Кладовая",
    price: 200,
    rarity: "legendary",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Контракт",
    drops: [
      { name: "Storage AK", chance: 20, rarity: "rare" },
      { name: "Dusty LR", chance: 25, rarity: "common" },
      { name: "Old Thompson", chance: 35, rarity: "epic" },
      { name: "Golden Bolt", chance: 20, rarity: "legendary" },
    ],
  },
  {
    id: "sleeping-bags",
    name: "Спальники",
    price: 80,
    rarity: "common",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Рулетка",
    drops: [
      { name: "Sleep AK", chance: 35, rarity: "common" },
      { name: "Dream Pistol", chance: 30, rarity: "common" },
      { name: "Night SMG", chance: 25, rarity: "rare" },
      { name: "Nightmare M39", chance: 10, rarity: "epic" },
    ],
  },
  {
    id: "big-boxes",
    name: "Большие ящики",
    price: 250,
    rarity: "legendary",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Контракт",
    drops: [
      { name: "Big AK", chance: 15, rarity: "legendary" },
      { name: "Massive LR", chance: 20, rarity: "epic" },
      { name: "Giant Thompson", chance: 30, rarity: "rare" },
      { name: "Huge M249", chance: 35, rarity: "common" },
    ],
  },
  {
    id: "doors",
    name: "Двери",
    price: 120,
    rarity: "rare",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Апгрейд",
    drops: [
      { name: "Door Breaker", chance: 28, rarity: "rare" },
      { name: "Key Master", chance: 25, rarity: "common" },
      { name: "Gate Keeper", chance: 27, rarity: "epic" },
      { name: "Portal Gun", chance: 20, rarity: "legendary" },
    ],
  },
  {
    id: "midnight",
    name: "Полночь",
    price: 180,
    rarity: "epic",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Контракт",
    drops: [
      { name: "Night AK", chance: 34, rarity: "rare" },
      { name: "Night Thompson", chance: 28, rarity: "common" },
      { name: "Night Bolt", chance: 22, rarity: "epic" },
      { name: "Starfall M249", chance: 16, rarity: "legendary" },
    ],
  },
  {
    id: "sunrise",
    name: "Рассвет",
    price: 220,
    rarity: "legendary",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Рулетка",
    drops: [
      { name: "Dawn AK", chance: 18, rarity: "legendary" },
      { name: "Morning LR", chance: 22, rarity: "epic" },
      { name: "Sunrise Thompson", chance: 28, rarity: "rare" },
      { name: "Early M39", chance: 32, rarity: "common" },
    ],
  },
];

export const RARITY_LABELS: Record<string, string> = {
  common: "Обычный",
  rare: "Редкий",
  epic: "Эпический",
  legendary: "Легендарный",
};

export const RARITY_COLORS: Record<string, string> = {
  common: "#9CA3AF",
  rare: "#3B82F6",
  epic: "#A855F7",
  legendary: "#F59E0B",
};
