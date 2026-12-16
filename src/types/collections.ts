export interface CollectionSummary {
  id: string;
  name: string;
  description: string | null;
  isFavorite: boolean;
  typeCounts: Record<string, number>; // itemType slug -> number of items
  updatedAt: string; // ISO date
}

export interface CollectionStats {
  total: number;
  favorites: number;
}
