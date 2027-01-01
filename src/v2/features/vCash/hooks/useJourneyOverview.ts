import { createContext, useContext } from 'react';
import type { mapJourneyOverview } from '../utils/overview';

export interface JourneyOverviewState {
  data?: ReturnType<typeof mapJourneyOverview>;
  loading: boolean;
  refreshing: boolean;
  errorProps?: {
    titleLabel: any;
    cta: { label: { key: string }; onPress: () => void };
  };
  refresh: () => void;
}

export const JourneyOverviewContext = createContext<
  JourneyOverviewState | undefined
>(undefined);

export const useJourneyOverview = () => {
  const overview = useContext(JourneyOverviewContext);
  if (!overview) {
    throw new Error(
      'useJourneyOverview must be used within VCashOverviewProvider'
    );
  }
  return overview;
};
