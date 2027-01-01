import {ILabelTranslation} from 'src/v2/components/atoms/text';

export type IPartnersService = {
  key: string;
  label: ILabelTranslation;
  sourceUrl?: string;
  iconName?: string;
  iconBg?: string;
  iconFill?: string;
  action?: () => void;
  pageKey?: string;
  type?: string;
  isNew?: boolean;
  enabled?: boolean;
  id?: number;
  needVisitorCheck?: boolean;
  isPopular?: boolean;
};

export type IPartnersServiceGroup = {
  items: IPartnersService[];
};
