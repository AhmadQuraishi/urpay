import React from 'react';
import type { VCashServiceIDType } from '../../types';
import VCashMilestoneCard from '../vCashMilestoneCard';
import VCashOverviewProvider from '../vCashOverviewProvider';
import VCashPaymentSummary, {
  type VCashPaymentSummaryProps,
} from '../vCashPaymentSummary';
import { EntitlementWrapper } from 'src/components/entitlementWrapper';
import { Util } from 'src/util';

export interface VCashSuccessCardProps
  extends Omit<VCashPaymentSummaryProps, 'vCashUsed'> {
  serviceId: VCashServiceIDType;
  mtoId?: string;
  vCashUsed?: VCashPaymentSummaryProps['vCashUsed'];
}

const VCashSuccessCard = ({
  serviceId,
  mtoId,
  totalAmount,
  vCashUsed = 0,
  walletAmount,
}: VCashSuccessCardProps) => (
  <EntitlementWrapper pageKey={Util.Constants.ITEM_ENTITLEMENTS.V_CASH}>
    {Number(vCashUsed) > 0 ? (
      <VCashPaymentSummary
        totalAmount={totalAmount}
        vCashUsed={vCashUsed}
        walletAmount={walletAmount}
      />
    ) : (
      <VCashOverviewProvider>
        <VCashMilestoneCard serviceId={serviceId} mtoId={mtoId} />
      </VCashOverviewProvider>
    )}
  </EntitlementWrapper>
);

export default React.memo(VCashSuccessCard);
