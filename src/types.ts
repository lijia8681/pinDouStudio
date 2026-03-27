export interface BeadColor {
  id: string;
  name: string;
  hex: string;
  count?: number;
}

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  artistAvatar: string;
  description: string;
  imageUrl: string;
  size: string;
  beadCount: number;
  materials: BeadColor[];
  likes: number;
  status?: 'Latest' | 'Completed' | 'In Progress';
}

export interface UserProfile {
  name: string;
  avatar: string;
  level: number;
  creations: number;
  followers: string;
  favorites: number;
  bio: string;
}
