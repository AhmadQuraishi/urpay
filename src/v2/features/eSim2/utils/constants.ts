

// Comprehensive Region Configuration
export const ESIM_REGIONS: {
  [key: string]: {
    code: string;
    name: string;
    bgColor: string;
    titleCountry: string;
  };
} = {
  af: {
    code: 'af',
    name: 'africa',
    bgColor: '#F05454',
    titleCountry: 'Esim.Region.Label1',
  },
  as: {
    code: 'as',
    name: 'asia',
    bgColor: '#0079EB',
    titleCountry: 'Esim.Region.Label2',
  },
  eu: {
    code: 'eu',
    name: 'europe',
    bgColor: '#FAB651',
    titleCountry: 'Esim.Region.Label3',
  },
  me: {
    code: 'me',
    name: 'middle east',
    bgColor: '#1D7C5A',
    titleCountry: 'Esim.Region.Label4',
  },
  na: {
    code: 'na',
    name: 'north america',
    bgColor: '#FF6E90',
    titleCountry: 'Esim.Region.Label5',
  },
  oc: {
    code: 'oc',
    name: 'oceania',
    bgColor: '#9370DB',
    titleCountry: 'Esim.Region.Label7',
  },
  sa: {
    code: 'sa',
    name: 'south america',
    bgColor: '#4E92F8',
    titleCountry: 'Esim.Region.Label6',
  },
};

// Backward compatibility - keeping old export structure
export const ESIM_REGION_BG_COLORS = Object.entries(ESIM_REGIONS).reduce((acc, [key, value]) => {
  acc[key] = {
    bgColor: value.bgColor,
    titleCountry: value.titleCountry,
  };
  return acc;
}, {} as { [key: string]: { bgColor: string; titleCountry: string } });

/**
 * Unsupported eSIM devices - devices that cannot install eSIM
 */
export const UNSUPPORTED_ESIM_DEVICES = {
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

