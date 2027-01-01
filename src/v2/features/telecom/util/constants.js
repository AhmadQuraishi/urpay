//@flow

import {AppStylesV2} from 'src/AppV2.style'; // constants issue
import {Util} from 'src/util';

export const ORIGIN_KEYS = Object.freeze({
  LOCAL: 'LOCAL',
  INTERNATIONAL: 'INTERNATIONAL',
  ESim: 'E-Sim',
});

export const CATALOGS_KEYS = Object.freeze({
  VOICE_AND_DATA: 'VOICE_AND_DATA',
  VOICE: 'VOICE',
  DATA: 'DATA',
});

type TIcon = {
  bgColor?: string,
  type?: string,
  resizeMode?: string,
};

type TRechargeOrigin = Array<{
  key: $Values<typeof ORIGIN_KEYS>,
  text: string,
  icon: {...TIcon, asIconWithNoBG?: boolean},
}>;

type TCatalogMeta = {
  [?string]: {
    icon: TIcon,
    descPkg: string,
    descNumber: string,
    titleNumber: string,
  },
};

type TProviderMeta = {
  [?string]: {
    icon: TIcon,
    iconEntry: TIcon,
    descCatalog?: string,
    titleCatalog?: string,
  },
};

export const RECHARGE_ORIGINS: TRechargeOrigin = [
  {
    key: ORIGIN_KEYS.INTERNATIONAL,
    text: 'MobileRecharge.MainButton',
    icon: {
      name: 'telecomIntl',
      type: 'icon',
      bgColor: 'transparent',
      asIconWithNoBG: true,
    },
    iconEntry: {name: 'telecomIntl', width: 32, height: 32},
  },
  {
    key: ORIGIN_KEYS.ESim,
    text: 'E-Sim.MainButton',
    icon: {
      name: 'EsimCard',
      type: 'icon',
      bgColor: 'transparent',
      asIconWithNoBG: true,
    },
    iconEntry: {name: 'EsimCard', width: 24, height: 27},
  },
];

export const CATALOGS_META: TCatalogMeta = {
  [CATALOGS_KEYS.VOICE]: {
    descPkg: 'Telecom.SawaR.Description',
    titleNumber: 'Telecom.Mobile.Title',
    descNumber: 'Telecom.Mobile.Description',
    icon: {name: 'Voice', type: 'icon', bgColor: AppStylesV2.purple},
  },
  [CATALOGS_KEYS.DATA]: {
    descPkg: 'Telecom.Quick.Description',
    titleNumber: 'Telecom.Account.Title',
    descNumber: 'Telecom.Account.Description',
    icon: {
      name: 'Data',
      type: 'icon',
      bgColor: AppStylesV2.background_positive,
    },
  },
  [CATALOGS_KEYS.VOICE_AND_DATA]: {
    descPkg: 'Telecom.SawaP.Description',
    descNumber: 'Telecom.Account.Description',
    titleNumber: 'Telecom.Account.Title',
    icon: {name: 'VoiceData', type: 'icon', bgColor: AppStylesV2.sky_blue},
  },
};

export const PROVIDERS = {
  STC: '1',
  ZAIN: '2',
  MOBILY: '3',
};

export const PROVIDERS_SUFFIX = {
  [PROVIDERS.STC]: 'STC',
  [PROVIDERS.ZAIN]: 'Zain',
  [PROVIDERS.MOBILY]: 'Mobily',
};

export const INTERNATIONAL_SUFFIX = 'International';

export const PROVIDERS_META: TProviderMeta = {
  [PROVIDERS.STC]: {
    titleCatalog: 'Telecom.STC.Section',
    descCatalog: 'Telecom.STC.Description',
    icon: {name: 'stc#revamp', type: 'icon', bgColor: AppStylesV2.purple},
    iconEntry: {name: 'stc#revamp', width: 48, height: 24},
  },
  [PROVIDERS.MOBILY]: {
    titleCatalog: 'Telecom.STC.Section',
    descCatalog: 'Telecom.Mobily.Description',
    icon: {
      name: 'telecom#Mobily',
      type: 'icon',
      bgColor: AppStylesV2.dodger_blue,
    },
    iconEntry: {
      name: 'telecomMobily2',
      resizeMode: 'contained',
      width: 29,
      height: 24,
    },
  },
  [PROVIDERS.ZAIN]: {
    titleCatalog: 'Telecom.STC.Section',
    descCatalog: 'Telecom.Zain.Description',
    icon: {
      name: 'zain#revamp',
      type: 'icon',
      bgColor: '#95C11F',
    },
    iconEntry: {
      name: 'zain#revamp',
      width: 24,
      height: 24,
    },
  },
};

export const SCREEN_NAME_MAP: any = {
  [PROVIDERS.STC]: Util.Constants.SCREENS_NAMES.TELECOM_LOCAL_PACKAGES_1,
  [PROVIDERS.ZAIN]: Util.Constants.SCREENS_NAMES.TELECOM_LOCAL_PACKAGES_2,
  [PROVIDERS.MOBILY]: Util.Constants.SCREENS_NAMES.TELECOM_LOCAL_PACKAGES_3,
};

export const ESIM_REGION_BG_COLORS: any = {
  ['af']: {
    bgColor: AppStylesV2.green,
    titleCountry: 'Esim.Region.Label1',
  },

  ['as']: {
    bgColor: AppStylesV2.dodger_blue,
    titleCountry: 'Esim.Region.Label2',
  },
  ['eu']: {
    bgColor: AppStylesV2.softOrange,
    titleCountry: 'Esim.Region.Label3',
  },

  ['me']: {
    bgColor: AppStylesV2.oceanBlue,
    titleCountry: 'Esim.Region.Label4',
  },

  ['na']: {
    bgColor: AppStylesV2.rosePink,
    titleCountry: 'Esim.Region.Label5',
  },

  ['oc']: {
    bgColor: AppStylesV2.lavenderPurple,
    titleCountry: 'Esim.Region.Label7',
  },

  ['sa']: {
    bgColor: AppStylesV2.skyBlue,
    titleCountry: 'Esim.Region.Label6',
  },
};

export const UNSUPPORTED_ESIM_DEVISES = {
  Apple: [
    // iPhone models without eSIM support
    'iPhone 5',
    'iPhone 5c',
    'iPhone 5s',
    'iPhone SE (1st generation)',
    'iPhone 6',
    'iPhone 6 Plus',
    'iPhone 6s',
    'iPhone 6s Plus',
    'iPhone 7',
    'iPhone 7 Plus',
    'iPhone 8',
    'iPhone 8 Plus',
    'iPhone X',

    // iPads without eSIM support
    'iPad Air (1st generation)',
    'iPad Air 2',
    'iPad (5th generation)',
    'iPad (6th generation)',
    'iPad Mini (1st generation)',
    'iPad Mini 2',
    'iPad Mini 3',
    'iPad Mini 4',
    'iPad Pro (1st generation)',
    'iPad Pro (2nd generation)',

    // Other considerations
    'iPod Touch (all generations)', // No cellular support, thus no eSIM support
  ],
};
