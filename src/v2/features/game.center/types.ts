
export interface FirebaseGameConfig {
  id: string;
  order: number;
  title: string;
  description: string;
  icon: string;
  enabled: boolean;
  visible: boolean;
  configKey: string;
}

export interface GameTip {
  title: string;
  description: string;
  iconUrl?: string;
}

export interface GameTipsSection {
  sectionTitle: string;
  tips: GameTip[];
}

export interface GameTutorial {
  title: string;
  subtitle: string;
  headerText?: string;
  backgroundImage?: string;
  foregroundStartedImage?: string;
  foregroundNotStartedImage?: string;
  isGameStarted?: boolean;
  sections: GameTipsSection[];
}

// ─── GameCardItem (what gets rendered in the grid) ──────────────────────────

export interface GameCardItem {
  id: string;
  order: number;
  title: string;
  description: string;
  image: string;
  configKey?: string;
  onPlay?: () => void;
  enabled: boolean;
  visible: boolean;
  hasHowToPlay: boolean;
  howToPlay?: GameTutorial;
}

// ─── GameCardEntry (registry entry — each game implements this) ─────────────

export interface GameCardEntry {
  /** Unique identifier for this game */
  id: string;
  /** Display order */
  order: number;
  /** Fetch any data needed for this card (API, remote config, etc.) */
  onFetch: () => Promise<void> | void;
  /** Returns the card data to render */
  getCardItem: () => GameCardItem;
}

// ─── Static Game Entry (for the built-in games) ─────────────────────────────

export interface StaticGameConfig {
  order: number;
  title: string;
  description: string;
  image: string;
  enabled: boolean;
  visible: boolean;
  configKey: string;
}

export interface StaticGameEntry {
  config: StaticGameConfig;
  pageKey: string;
}
