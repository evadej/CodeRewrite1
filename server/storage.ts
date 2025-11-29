import fs from "fs";
import path from "path";
import { nanoid } from "nanoid";
import type { Case, Drop } from "@shared/schema";
import { caseSchema } from "@shared/schema";

const DEFAULT_CASES: Case[] = [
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
  {
    id: "ocean-blue",
    name: "Океан",
    price: 110,
    rarity: "rare",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Рулетка",
    drops: [
      { name: "Wave Pistol", chance: 35, rarity: "common" },
      { name: "Deep Rifle", chance: 30, rarity: "rare" },
      { name: "Kraken Shotgun", chance: 25, rarity: "epic" },
      { name: "Leviathan M249", chance: 10, rarity: "legendary" },
    ],
  },
  {
    id: "fire-glow",
    name: "Пламя",
    price: 135,
    rarity: "epic",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Рулетка",
    drops: [
      { name: "Ember SMG", chance: 32, rarity: "common" },
      { name: "Inferno Pistol", chance: 28, rarity: "rare" },
      { name: "Blaze AK", chance: 26, rarity: "epic" },
      { name: "Wildfire LR", chance: 14, rarity: "legendary" },
    ],
  },
  {
    id: "shadow-night",
    name: "Тень",
    price: 95,
    rarity: "common",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Контракт",
    drops: [
      { name: "Shadow Blade", chance: 40, rarity: "common" },
      { name: "Darkness Rifle", chance: 30, rarity: "common" },
      { name: "Void SMG", chance: 20, rarity: "rare" },
      { name: "Abyss LR", chance: 10, rarity: "epic" },
    ],
  },
  {
    id: "golden-rush",
    name: "Золото",
    price: 300,
    rarity: "legendary",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Апгрейд",
    drops: [
      { name: "Gold Coin", chance: 12, rarity: "legendary" },
      { name: "Treasure AK", chance: 18, rarity: "epic" },
      { name: "Riches Rifle", chance: 28, rarity: "rare" },
      { name: "Wealth SMG", chance: 42, rarity: "common" },
    ],
  },
  {
    id: "ice-crystal",
    name: "Лёд",
    price: 105,
    rarity: "rare",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Рулетка",
    drops: [
      { name: "Frost Pistol", chance: 34, rarity: "common" },
      { name: "Blizzard Rifle", chance: 32, rarity: "rare" },
      { name: "Snowstorm AK", chance: 24, rarity: "epic" },
      { name: "Absolute Zero M249", chance: 10, rarity: "legendary" },
    ],
  },
  {
    id: "neon-cyberpunk",
    name: "Киберпанк",
    price: 175,
    rarity: "epic",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Контракт",
    drops: [
      { name: "Circuit Board", chance: 30, rarity: "common" },
      { name: "Hologram Rifle", chance: 28, rarity: "rare" },
      { name: "Digital Phantom", chance: 28, rarity: "epic" },
      { name: "Matrix Code M249", chance: 14, rarity: "legendary" },
    ],
  },
  {
    id: "desert-sand",
    name: "Пустыня",
    price: 70,
    rarity: "common",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Апгрейд",
    drops: [
      { name: "Sand Storm", chance: 38, rarity: "common" },
      { name: "Dune Rifle", chance: 32, rarity: "common" },
      { name: "Mirage SMG", chance: 20, rarity: "rare" },
      { name: "Oasis M249", chance: 10, rarity: "epic" },
    ],
  },
  {
    id: "forest-green",
    name: "Лес",
    price: 115,
    rarity: "rare",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Рулетка",
    drops: [
      { name: "Leaf Cutter", chance: 33, rarity: "common" },
      { name: "Branch Rifle", chance: 31, rarity: "rare" },
      { name: "Oak AK", chance: 26, rarity: "epic" },
      { name: "Ancient Tree", chance: 10, rarity: "legendary" },
    ],
  },
  {
    id: "volcano-inferno",
    name: "Вулкан",
    price: 240,
    rarity: "legendary",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Контракт",
    drops: [
      { name: "Magma Gun", chance: 15, rarity: "legendary" },
      { name: "Lava AK", chance: 20, rarity: "epic" },
      { name: "Molten Rifle", chance: 32, rarity: "rare" },
      { name: "Ash SMG", chance: 33, rarity: "common" },
    ],
  },
  {
    id: "storm-thunder",
    name: "Гроза",
    price: 150,
    rarity: "epic",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Рулетка",
    drops: [
      { name: "Thunder Bolt", chance: 29, rarity: "common" },
      { name: "Lightning Rifle", chance: 29, rarity: "rare" },
      { name: "Storm AK", chance: 28, rarity: "epic" },
      { name: "Tornado M249", chance: 14, rarity: "legendary" },
    ],
  },
  {
    id: "space-galaxy",
    name: "Космос",
    price: 280,
    rarity: "legendary",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Апгрейд",
    drops: [
      { name: "Supernova", chance: 14, rarity: "legendary" },
      { name: "Black Hole AK", chance: 21, rarity: "epic" },
      { name: "Asteroid Rifle", chance: 30, rarity: "rare" },
      { name: "Comet SMG", chance: 35, rarity: "common" },
    ],
  },
  {
    id: "mystic-magic",
    name: "Магия",
    price: 190,
    rarity: "epic",
    image: "https://i.ibb.co/Mxvgd7g7/Chat-GPT-Image-28-2025-17-57-03.png",
    tag: "Контракт",
    drops: [
      { name: "Spell Book", chance: 27, rarity: "common" },
      { name: "Enchanted Rifle", chance: 29, rarity: "rare" },
      { name: "Wizard AK", chance: 27, rarity: "epic" },
      { name: "Ancient Scroll", chance: 17, rarity: "legendary" },
    ],
  },
];

const INITIAL_CASES_COUNT = DEFAULT_CASES.length;

const DATA_DIR = path.join(process.cwd(), "data");
const CASES_FILE = path.join(DATA_DIR, "cases.json");

function normalizeCase(raw: any): Case {
  const hasDrops = Array.isArray(raw.drops) && raw.drops.length > 0;
  const fallbackDrop = [
    {
      name: `Выигрыш ${raw.name ?? "предмет"}`,
      chance: 100,
      rarity: raw.rarity ?? "common",
    },
  ];

  return caseSchema.parse({
    ...raw,
    tag: typeof raw.tag === "string" ? raw.tag : "",
    drops: hasDrops ? raw.drops : fallbackDrop,
  });
}

export interface IStorage {
  getCases(): Promise<Case[]>;
  getCaseById(id: string): Promise<Case | undefined>;
  upsertCase(input: Partial<Case> & Pick<Case, "name" | "price" | "rarity" | "image">): Promise<Case>;
  deleteCase(id: string): Promise<boolean>;
  rollDrop(caseItem: Case): Promise<Drop>;
}

export class MemStorage implements IStorage {
  private cases: Case[];

  constructor() {
    this.cases = this.loadCases();
  }

  private loadCases(): Case[] {
    try {
      if (fs.existsSync(CASES_FILE)) {
        const raw = fs.readFileSync(CASES_FILE, "utf-8");
        const parsed = JSON.parse(raw) as Case[];
        const validated = parsed.map((c) => normalizeCase(c));
        return validated;
      }
      this.persistCases(DEFAULT_CASES);
      return DEFAULT_CASES;
    } catch (error) {
      console.warn("Failed to load cases from disk, using defaults", error);
      return DEFAULT_CASES;
    }
  }

  private persistCases(cases: Case[]) {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(CASES_FILE, JSON.stringify(cases, null, 2), "utf-8");
    } catch (error) {
      console.warn("Failed to persist cases to disk", error);
    }
  }

  async getCases(): Promise<Case[]> {
    return this.cases;
  }

  async getCaseById(id: string): Promise<Case | undefined> {
    return this.cases.find((c) => c.id === id);
  }

  async upsertCase(input: Partial<Case> & Pick<Case, "name" | "price" | "rarity" | "image">): Promise<Case> {
    const existingIndex = input.id ? this.cases.findIndex((c) => c.id === input.id) : -1;
    const baseCase: Case =
      existingIndex >= 0
        ? this.cases[existingIndex]
        : {
            id: nanoid(8),
            name: input.name,
            price: input.price,
            rarity: input.rarity,
            image: input.image,
            tag: typeof input.tag === "string" ? input.tag : "",
            drops: [
              { name: `Выигрыш ${input.name}`, chance: 100, rarity: input.rarity },
            ],
          };

    const nextCase: Case = {
      ...baseCase,
      ...input,
      tag: typeof input.tag === "string" ? input.tag : baseCase.tag ?? "",
      drops: baseCase.drops?.length ? baseCase.drops : [
        { name: `Выигрыш ${input.name}`, chance: 100, rarity: input.rarity },
      ],
    };

    const validated = normalizeCase(nextCase);

    if (existingIndex >= 0) {
      this.cases[existingIndex] = validated;
    } else {
      this.cases.push(validated);
    }

    this.persistCases(this.cases);
    return validated;
  }

  async deleteCase(id: string): Promise<boolean> {
    const initialLength = this.cases.length;
    this.cases = this.cases.filter((c) => c.id !== id);
    const changed = this.cases.length !== initialLength;
    if (changed) {
      this.persistCases(this.cases);
    }
    return changed;
  }

  async rollDrop(caseItem: Case): Promise<Drop> {
    const roll = Math.random() * 100;
    let acc = 0;
    for (const drop of caseItem.drops) {
      acc += drop.chance;
      if (roll <= acc) {
        return drop;
      }
    }
    return caseItem.drops[caseItem.drops.length - 1];
  }
}

export const storage = new MemStorage();
