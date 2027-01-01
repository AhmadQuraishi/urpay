import {NativeStackNavigationProp} from '@react-navigation/native-stack';

import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {
  SadadMOIBillerType,
  SadadMOIFeeItem,
  SadadMOIFeeResType,
  SadadMOIFieldType,
  SadadMOIServiceItemType,
} from 'src/v2/features/sadadMOI/api/moi.types';
import type {
  MOIFormValuesT,
  MOIModeT,
} from 'src/v2/features/sadadMOI/util/types';

export type CommonT = {
  mode: MOIModeT;
  biller: SadadMOIBillerType;
  service: SadadMOIServiceItemType;
  field: SadadMOIFieldType;
};

export type MOIStackParamList = {
  [PrivateRoutes.SADAD_MOI.MODES]: undefined;
  [PrivateRoutes.SADAD_MOI.CATEGORIES]: {
    mode: CommonT['mode'];
    billers: CommonT['biller'][];
  };
  [PrivateRoutes.SADAD_MOI.SERVICES]: {
    mode: CommonT['mode'];
    biller: CommonT['biller'];
    services: SadadMOIServiceItemType[];
  };
  [PrivateRoutes.SADAD_MOI.FORM]: {
    isTrafficViolationFlow?: boolean;
    mode: CommonT['mode'];
    biller: CommonT['biller'];
    service: CommonT['service'];
    services?: CommonT['service'][];
    fields: CommonT['field'][];
  };
  [PrivateRoutes.SADAD_MOI.VIOLATIONS]: {
    withRightIcon?: boolean;
    violatorId: string;
    violationNumber?: string;
    mode: CommonT['mode'];
    biller: CommonT['biller'];
    service: CommonT['service'];
    fields: CommonT['field'][];
  };
  [PrivateRoutes.SADAD_MOI.CONFIRMATION]: {
    violatorId: string;
    mode: CommonT['mode'];
    biller: CommonT['biller'];
    service: CommonT['service'];
    fields: CommonT['field'][];
    feeDetails: SadadMOIFeeResType & {TotalAmount?: any};
    formValues: MOIFormValuesT;
    isViolationSpecialFlow?: boolean;
    paymentsList?: Array<SadadMOIFeeItem>;
  };
  [PrivateRoutes.SADAD_MOI.OTP]: {
    mode: CommonT['mode'];
    fields: CommonT['field'][];
    detailsData: SadadMOIFeeResType;
    formValues: MOIFormValuesT;
    paymentsList?: Array<SadadMOIFeeItem>;
  };
  [PrivateRoutes.SADAD_MOI.SUCCESS]: {
    service: CommonT['service'];
    mode: CommonT['mode'];
    amount: number | string;
  };
};

export type MOINavigationProp = NativeStackNavigationProp<MOIStackParamList>;
