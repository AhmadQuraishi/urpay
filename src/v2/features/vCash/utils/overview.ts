import moment from 'moment';
import type { VCashJourney, VCashJourneyOverview } from '../api/types';
import type { VCashJourneyProgress } from '../types';
import VCashUtils from '.';

const getJourneyForConfiguration = (
  journeys: VCashJourney[],
  configurationId: string | undefined
): VCashJourney | undefined => {
  const matchingJourneys = journeys.filter(
    (journey) => journey.journeyConfigurationId === configurationId
  );
  return matchingJourneys.find((journey) => journey.status === 'ACTIVE');
};

export const mapJourneyOverview = (
  overview: VCashJourneyOverview,
  now = Date.now()
): { totalBalance?: number; services: VCashJourneyProgress[] } => {
  const currentDate = moment.utc(now);
  const allJourneys = overview.journeys || [];
  const serviceIds = VCashUtils.GetServiceIds();
  const services = (overview.journeyConfigs ?? []).flatMap(
    (config): VCashJourneyProgress[] => {
      const serviceId = Object.values(serviceIds).find(
        (id) => id === config.name
      );
      // A service this app version doesn't know must not break the others.
      if (!serviceId) {
        return [];
      }
      const metadata = VCashUtils.GetService(serviceId);
      if (!metadata) {
        return [];
      }
      const journey = getJourneyForConfiguration(allJourneys, config.id);
      const milestones = [...(config.milestones || [])].sort(
        (a, b) => a.order - b.order
      );
      // Out-of-range progress from the backend is clamped instead of thrown.
      const reportedOrder = journey?.currentMilestoneOrder ?? 0;
      const currentOrder = Number.isInteger(reportedOrder)
        ? Math.min(Math.max(reportedOrder, 0), milestones.length)
        : 0;
      const progress = VCashUtils.GetProgress(currentOrder, milestones.length);
      const expiration = journey?.expireAfter;
      const expirationDate =
        expiration !== undefined ? moment.utc(expiration) : undefined;
      return [
        {
          id: metadata.id,
          labelKey: metadata.labelKey,
          iconName: metadata.iconName,
          amount: journey?.accumulatedBalance ?? 0,
          currentMilestoneOrder: currentOrder,
          progressSegments: progress.total,
          progressPercentage: progress.percentage,
          daysLeft:
            journey?.status === 'ACTIVE' &&
            expirationDate &&
            expirationDate.isAfter(currentDate)
              ? Math.ceil(expirationDate.diff(currentDate, 'days', true))
              : undefined,
          // The current order is the last milestone earned by the user.
          // Backend amounts are per-milestone; the UI shows running totals.
          milestones: milestones.map((milestone, index) => ({
            id: milestone.id,
            amount: milestones
              .slice(0, index + 1)
              .reduce((total, item) => total + (item.amount ?? 0), 0),
            state:
              currentOrder === 0
                ? 'upcoming'
                : milestone.order < currentOrder
                ? 'completed'
                : milestone.order === currentOrder
                ? 'current'
                : 'upcoming',
          })),
        },
      ];
    }
  );
  return { totalBalance: overview.totalBalance, services };
};
