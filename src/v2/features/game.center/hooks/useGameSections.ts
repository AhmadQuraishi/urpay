import {useMemo} from 'react';
import {GameCardEntry} from '../types';
import {getGameRegistry} from '../components/gameSections';

interface UseGameSectionsResult {
  games: GameCardEntry[];
}

const useGameSections = (): UseGameSectionsResult => {
  const games = useMemo(() => getGameRegistry(), []);

  return {games};
};

export default useGameSections;
