import type {
  SadadMOIBillerType,
  SadadMOIFieldValueType,
  SadadMOIServiceItemType,
} from 'src/v2/features/sadadMOI/api/moi.types';

import {MOI_MODES} from './constants';

export type MOIFormValuesT = {
  category: SadadMOIBillerType;
  service: SadadMOIServiceItemType;
} & {
  [fieldId: string]: SadadMOIFieldValueType | string;
};

export type DDLPossibleT = Array<SadadMOIBillerType | SadadMOIServiceItemType>;

export type MOIModeT = (typeof MOI_MODES)[keyof typeof MOI_MODES];
