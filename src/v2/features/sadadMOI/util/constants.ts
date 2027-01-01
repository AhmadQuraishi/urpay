import {IAvatarViewProps} from 'src/v2/components/atoms/avatar';

export const MOI_BILLERS = {
  TRAFFIC_VIOLATION: '093',
};

export const MOI_SERVICES = {
  VIOLATOR_ID: '040',
  VIOLATION_ID: '041',
};

export const MOI_FIELD_TYPES = {
  NUMERIC: 'NUMERIC',
  DATE_HIJRI: 'DATE_HIJRI',
  DATE: 'DATE',
  LIST: 'LIST',
};

export const SERVICE_IDS = {
  VIOLATOR_ID: '041',
};

export const BILLERS_META: {[key: string]: IAvatarViewProps} = {
  // "Residents Services"
  '090': {
    iconName: 'SADAD_MOI_090',
    backgroundColor: '#8265F5',
    fill: 'transparent',
  },
  // "CIVIL Registration"
  '096': {
    iconName: 'SADAD_MOI_096',
    backgroundColor: '#FB6666',
    fill: 'transparent',
  },
  // "Driving License"
  '091': {
    iconName: 'SADAD_MOI_091',
    backgroundColor: '#9E36CF',
    fill: 'transparent',
  },
  // "Motor Vehicles"
  '094': {
    iconName: 'SADAD_MOI_094',
    backgroundColor: '#07B293',
    fill: 'white',
  },
  // "Saudi Passports"
  '092': {
    iconName: 'SADAD_MOI_092',
    backgroundColor: '#36C6CF',
    fill: 'transparent',
  },
  // "Labor Importation"
  '095': {
    iconName: 'SADAD_MOI_095',
    backgroundColor: '#3344A0',
    fill: 'transparent',
  },
  // "Traffic Violations"
  [MOI_BILLERS.TRAFFIC_VIOLATION]: {
    iconName: 'SADAD_MOI_093',
    backgroundColor: '#E49700',
    fill: 'transparent',
  },
  // "National Platform for Violations"
  '126': {
    iconName: 'SADAD_MOI_126',
    backgroundColor: '#2F8D56',
    fill: 'transparent',
  },
  // "Entry Ports Payments"
  '127': {
    iconName: 'SADAD_MOI_127',
    backgroundColor: '#C33A6E',
    fill: 'transparent',
  },
  // "Civil Defense"
  '158': {
    iconName: 'SADAD_MOI_158',
    backgroundColor: '#A11E22',
    fill: 'transparent',
  },
};

export const NUMBER_TO_WORD = {
  '1': 'first',
  '2': 'second',
  '3': 'third',
  '4': 'fourth',
  '5': 'fifth',
  '6': 'sixth',
  '7': 'seventh',
  '8': 'eighth',
  '9': 'ninth',
  '10': 'tenth',
  '11': 'eleventh',
  '12': 'twelfth',
};

export const MOI_MODES = {
  REFUND: 'Refund',
  PAYMENT: 'payment',
} as const;

export const DATE_REGEX: RegExp = new RegExp(
  '^(13|14)\\d\\d[\\/](0[1-9]|1[012])[\\/](0[1-9]|[12][0-9]|3[00])$'
);
