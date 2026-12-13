export type Platform = "PC" | "PS5" | "XBOX" | "SIM" | "VR";

export type RoomFilterCategory = "ALL" | "PC" | "CONSOLE" | "SIM" | "VR";

export interface GamingRoom {
  id: string;
  slug: string;
  name: string;
  category: string;
  filterGroup: Exclude<RoomFilterCategory, "ALL">;
  tagline: string;
  description: string;
  image: string;
  devices: string;
  setupCount: number;
  featured?: boolean;
  specs: { label: string; value: string }[];
  stations: { code: string; label: string; status: "Ready" | "Unavailable" }[];
  highlights: string[];
  popularGames: string[];
}

export interface GameItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  genre: string;
  genreGroup: "Action" | "FPS" | "Sports" | "Racing" | "Fighting" | "Adventure" | "VR";
  platforms: Platform[];
  image: string;
  number: string;
  players: string;
  description: string;
  recommendedRoomId: string;
  recommendedRoomName: string;
}

export type PricingStationType = "PC" | "PS5" | "XBOX" | "SIM" | "VR";

export interface PricingPackage {
  id: string;
  label: string;
  durationMinutes: number;
  price: number;
}

export interface GroupDiscountTier {
  stationCount: number;
  percent: number;
}

export interface PricingPlan {
  id: string;
  roomId: string;
  stationType: PricingStationType;
  label: string;
  unitLabel: string;
  stationCount: number;
  hourlyRate: number;
  packages: PricingPackage[];
  groupDiscounts?: GroupDiscountTier[];
}

export interface PricingCategory {
  number: string;
  name: string;
  slug: string;
  description: string;
  devices: string;
  setupCount: number;
  roomId: string;
  plans: PricingPlan[];
  includedFeatures: string[];
}
