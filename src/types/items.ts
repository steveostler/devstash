export interface ItemSummary {
  id: string;
  title: string;
  description: string | null;
  isFavorite: boolean;
  isPinned: boolean;
  lastUsedAt: string | null; // ISO date
  tags: string[];
  itemType: {
    name: string;
    slug: string;
  };
}

export interface ItemStats {
  total: number;
  favorites: number;
}
