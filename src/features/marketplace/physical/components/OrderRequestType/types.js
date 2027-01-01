// @flow
import {type React$Ref} from 'react';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';

type RequestType = {
  icon: string,
  label: string,
  iconBgColor: string,
  onPress: () => void,
};

type OrderRequestTypeProps = {
  requestTypeRef: React$Ref<typeof SliderModalV2>,
  title?: string,
  requestTypes: Array<RequestType>,
};

type RequestListProps = {
  icon: string,
  iconBgColor: string,
  onPress: () => void,
  contentColor: string,
  labelSize?: number,
  label?: string,
};

export type {OrderRequestTypeProps, RequestListProps};
