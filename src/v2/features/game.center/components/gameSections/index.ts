import {GameCardEntry, FirebaseGameConfig} from '../../types';
import {Util} from 'urpay/utils/index';
import createCashbackGame from './games/cashbackGame';
import createScratchToWin from './games/scratchToWin';
import createSpinTheWheel from './games/spinTheWheel';
import createDynamicGame from './dynamicGame';

// ─── Registry ───────────────────────────────────────────────────────────────

/**
 * Returns all registered game card entries sorted by order.
 * Each card is self-contained — it handles its own fetch/visibility.
 * To add a new game: create a factory file and add it to the array below.
 */
export const getGameRegistry = (): GameCardEntry[] => {
  // Static games (always in code)
  const staticGames: GameCardEntry[] = [
    createCashbackGame(),
    createScratchToWin(),
    createSpinTheWheel(),
  ];

  // Dynamic games (from Firebase)
  let dynamicGames: GameCardEntry[] = [];
  try {
    const parsed = Util.RemoteConfig.getGamesCenterConfig();
    const firebaseGames: FirebaseGameConfig[] = parsed?.games ?? [];
    dynamicGames = firebaseGames.map(createDynamicGame);
  } catch {
    // Firebase failed — no dynamic games
  }

  return [...staticGames, ...dynamicGames].sort((a, b) => a.order - b.order);
};

