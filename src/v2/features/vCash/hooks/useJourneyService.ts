import { useMemo } from 'react';
import type { VCashServiceIDType } from '../types';
import { useJourneyOverview } from './useJourneyOverview';

export const useJourneyService = (serviceId: VCashServiceIDType) => {
  const overview = useJourneyOverview();
  const service = useMemo(
    () => overview.data?.services.find((item) => item.id === serviceId),
    [overview.data, serviceId]
  );
  const errorProps = useMemo(
    () =>
      overview.errorProps ??
      (overview.data && !service
        ? {
            titleLabel: { key: '400' },
            cta: {
              label: { key: 'TryAgain.Button' },
              onPress: overview.refresh,
            },
          }
        : undefined),
    [overview.data, overview.errorProps, overview.refresh, service]
  );
  return { ...overview, service, errorProps };
};
