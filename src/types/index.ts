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
  stations: { code: string; label: string; status: "Ready" | "Coming Soon" }[];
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

export interface PricingCategory {
  number: string;
  name: string;
  slug: string;
  description: string;
  devices: string;
  setupCount: number;
  roomId: string;
  hourlyStatus: string;
  includedFeatures: string[];
}
