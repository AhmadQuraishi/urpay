import {DeliveryAddressItemType} from 'src/v2/features/marketplace/api/marketplace.types';

type DeliveryLocationCellTypes = {
  onEditPressed: () => void;
  onDeletePressed: () => void;
  title: string;
  subTitle: string;
  isDefault?: boolean;
  iconName: string;
  onSelect?: () => void;
  isSelected?: boolean;
};

export type {DeliveryLocationCellTypes};
