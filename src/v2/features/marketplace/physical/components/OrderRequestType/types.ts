import {RefObject} from 'react';
import {TextSize} from 'src/v2/components/atoms/text';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';

type RequestType = {
  icon: string;
  label: string;
  iconBgColor: string;
  onPress: () => void;
};

type OrderRequestTypeProps = {
  requestTypeRef: RefObject<BottomSheetRef>;
  title?: string;
  requestTypes: Array<RequestType>;
};

type RequestListProps = {
  icon: string;
  iconBgColor: string;
  onPress: () => void;
  contentColor: string;
  labelSize?: TextSize;
  label?: string;
};

export type {OrderRequestTypeProps, RequestListProps};
