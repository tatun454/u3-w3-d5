// Card component props
export interface CardMusicProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
  isRadio?: boolean;
  className?: string;
  onClick?: () => void;
}

// Section component props
export interface SectionProps {
  title: string;
  items: CardMusicProps[];
  className?: string;
}

// Store state interfaces
export interface AppState {
  currentTrack: string | null;
  isPlaying: boolean;
  playlist: string[];
  currentSection: string;
  favorites: string[];
  recentlyPlayed: string[];
}

// Action types
export type AppAction =
  | { type: "SET_CURRENT_TRACK"; payload: string }
  | { type: "PLAY_TRACK"; payload: string }
  | { type: "PAUSE_TRACK" }
  | { type: "TOGGLE_FAVORITE"; payload: string }
  | { type: "ADD_TO_RECENTLY_PLAYED"; payload: string }
  | { type: "SET_PLAYLIST"; payload: string[] }
  | { type: "SET_CURRENT_SECTION"; payload: string };

// Context types
export interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

// Theme types
export interface Theme {
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  background: string;
}

export interface Album {
  cover_medium: string;
}

export interface Artist {
  name: string;
}

export interface Release {
  id: number;
  title: string;
  artist: Artist;
  album: Album;
}
