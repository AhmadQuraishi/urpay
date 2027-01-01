import type {
  VCashConfigT,
  VCashServiceConfigT,
} from 'src/util/types.remote-config';
import type { MilestonePreview, VCashServiceIDType } from '../types';
import { MTO } from 'src/v2/features/transfers/business/types';
import { Util } from 'src/util';

class Utils {
  Config?: VCashConfigT;

  GetConfig = () => {
    if (!this.Config) {
      this.Config = Util.RemoteConfig.getVCashConfig() || ({} as VCashConfigT);
    }
    return this.Config || ({} as VCashConfigT);
  };

  GetServiceIds = () =>
    this.GetConfig().serviceIds || ({} as VCashConfigT['serviceIds']);

  GetServices = () =>
    this.GetConfig().services || ({} as VCashConfigT['services']);

  GetRules = () => Util.RemoteConfig.getVCashConfig().rules || [];

  GetService = (
    serviceId: VCashServiceIDType
  ): VCashServiceConfigT | undefined =>
    Object.values(this.GetServices()).find(
      (service) => service.id === serviceId
    );

  IsServiceEnabled = (serviceId: VCashServiceIDType, mtoId?: string) => {
    const service = this.GetService(serviceId);
    if (!service || !service.enabled) {
      return false;
    }
    if (!service.mtos) {
      return true;
    }

    const normalizedMTO = mtoId ? this.NormalizeMTO(mtoId) : undefined;
    return normalizedMTO
      ? service.mtos[normalizedMTO]?.enabled === true
      : false;
  };

  NormalizeMTO = (mtoId: string): MTO | undefined => {
    switch (mtoId.replace(/[\s_-]/g, '').toUpperCase()) {
      case 'WU':
      case 'WESTERNUNION':
        return MTO.WesternUnion;
      case 'MONEYGRAM':
        return MTO.MoneyGram;
      case 'H2H':
        return MTO.H2H;
      case 'TRANSFAST':
        return MTO.TransFast;
      case 'RIA':
        return MTO.Ria;
      default:
        return undefined;
    }
  };

  IsEntitled = (): boolean => {
    return (
      Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.V_CASH)
        ?.entitled === true
    );
  };

  GetProgress = (
    currentMilestoneOrder: number | null | undefined,
    totalMilestones: number | null | undefined
  ) => {
    const total = totalMilestones ?? 0;
    const current = totalMilestones == null ? 0 : currentMilestoneOrder ?? 0;
    if (
      !Number.isInteger(current) ||
      !Number.isInteger(total) ||
      current < 0 ||
      total < 0 ||
      current > total
    ) {
      throw new Error('Invalid vCash milestone progress');
    }

    return {
      current,
      total,
      percentage: total > 0 ? (current / total) * 100 : 0,
      segments: Array.from({ length: total }, (_, index) =>
        index < current ? 100 : 0
      ),
      before: `${current}/${total}`,
      after: `0/${total}`,
    };
  };

  GetMilestones = (milestones?: readonly MilestonePreview[] | null) => {
    const allMilestones = milestones ?? [];
    const milestoneRows = Array.from(
      { length: Math.ceil(allMilestones.length / 3) },
      (_, index) => allMilestones.slice(index * 3, index * 3 + 3)
    );
    const currentIndex = Math.max(
      allMilestones.findIndex((milestone) => milestone.state === 'current'),
      0
    );

    return {
      milestoneRows,
      currentMilestoneRow: milestoneRows[Math.floor(currentIndex / 3)] ?? [],
      nextMilestone: allMilestones.find(
        (milestone) => milestone.state === 'upcoming'
      ),
    };
  };
}

const VCashUtils = new Utils();

export default VCashUtils;
