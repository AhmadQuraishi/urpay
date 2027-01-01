import type { VCashServiceIDType } from '../types';
import { VCashRoutesList } from './keys';

export type VCashStackParamList = {
  [VCashRoutesList.DASHBOARD]: undefined;
  [VCashRoutesList.RULES]: undefined;
  [VCashRoutesList.PROGRESS_DETAILS]: {
    serviceId: VCashServiceIDType;
  };
};
