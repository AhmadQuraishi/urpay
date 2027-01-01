type ThemeDataType = {
  isDark: boolean;
  json: string;
  data?: any;
  titleKey: string;
  subtitleKey: string;
  imageUrl: string;
  isVisible: boolean;
  isForce: boolean;
  tiers: Array<string>;
  eligibility: Array<string>;
  action?: { url: string, label: string }
  id: string;
  priority: number;
};

export { ThemeDataType };
