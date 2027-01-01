import {LabelTranslationType} from 'src/v2/components/atoms/text';

export type IPopularService = {
  key: string;
  label: LabelTranslationType;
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

export type IPopularServiceGroup = {
  items: IPopularService[];
};
