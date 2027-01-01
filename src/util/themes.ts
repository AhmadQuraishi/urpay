import AsyncStorage from '@react-native-async-storage/async-storage';
import {Platform, Dimensions} from 'react-native';
import {getBrand, hasNotch} from 'react-native-device-info';
import {Util} from './index';
import type {ThemeType, ThemeColorsType} from './types';

const hasNotchAndIphone = () => hasNotch() && getBrand() === 'Apple';

const calculateTheme = (theme?: {
  splash: Object;
  header: Object;
  splashes: Object;
  headers: Object;
  colors: Object;
}): ThemeType => {
  const colors = theme?.colors ?? defaultColors;
  const TOD = Util.Functions.getTimeOfDay();

  let header;
  if (theme?.headers && theme.headers[TOD]) {
    header = {
      ...theme.headers[TOD],
      getBase64: () => getBase64('header' + TOD),
    };
  } else if (theme?.header) {
    header = {
      ...theme.header,
      getBase64: () => getBase64('header'),
    };
  }

  let splash;
  if (theme?.splashes && theme.splashes[TOD]) {
    splash = {
      ...theme.splashes[TOD],
      getBase64: () => getBase64('splash' + TOD),
    };
  } else if (theme?.splash) {
    splash = {
      ...theme.splash,
      getBase64: () => getBase64('splash'),
    };
  }

  return {
    ...colors,
    header: header,
    splash: splash,
    // Extra Styles
    ...{
      input_border_color: colors.base_color_8,
      disabled_opacity: 0.5,
      header_height: hasNotchAndIphone() ? 97 : 80,
      modalHeight: Dimensions.get('window').height - 50,
      dashboard_header_height: hasNotchAndIphone() ? 140 : 100,
      dashboard_header_height_extended: hasNotchAndIphone() ? 150 : 110,
      inputHeight: 50,
      page_padding: 15,
      card_border_radius: 10,
      tabs_height: hasNotchAndIphone()
        ? 80 + platformTabHandel()
        : 65 + platformTabHandel(),

      disabledStyle: {
        opacity: 0.4,
        elevation: 0,
      },

      shadow: (size: number = 2) => {
        return {
          shadowColor: colors.base_color_5,
          shadowOffset: {
            width: size,
            height: size,
          },
          shadowOpacity: 0,
          shadowRadius: 5,
          elevation: 0,
        };
      },
    },
  };
};

const getBase64 = async (key) => {
  try {
    const image = await AsyncStorage.getItem(key);
    if (image) {
      return JSON.parse(image)?.base64;
    }
  } catch (error) {
    console.error('getBase64', error);
  }
};

const platformTabHandel = () => {
  if (Platform.OS === 'android') {
    return 10;
  }
  return 0;
};

const defaultColors: ThemeColorsType = {
  primary_color_1: '#0c1256',
  primary_color_2: '#1E3D8E',
  primary_color_3: '#FAA72A',
  primary_color_4: '#FFFFFF',
  secondary_color_1: '#6f0091',
  secondary_color_2: '#f02b3a',
  secondary_color_3: '#e00000',
  secondary_color_4: '#fdb725',
  secondary_color_5: '#787E8C',
  secondary_color_6: '#EBEDF1',
  secondary_color_7: '#198300',
  secondary_color_8: '#C34646',

  supporting_color_1: '#1445b9',
  supporting_color_2: '#071e74',
  supporting_color_3: '#47c7ec',
  supporting_color_4: '#000928',
  supporting_color_5: '#85b8fd',

  base_color_1: '#000000',
  base_color_2: '#191B1E',
  base_color_3: '#444444',
  base_color_4: '#6d6d6d',
  base_color_5: '#7c7c7c',
  base_color_6: '#939193',
  base_color_7: '#b3b3b3',
  base_color_8: '#e5e5e5',
  base_color_9: '#f3f3f3',
  base_color_10: '#ffffff',

  indication_color_1: '#1445b9',
  indication_color_2: '#3ccbf0',
  indication_color_3: '#47c6b4',
  indication_color_4: '#c2cdd6',

  body_bg_color_1: '#142e8c',
  body_bg_color_2: '#1445b9',
  body_bg_color_3: '#56A3A6',
  body_bg_color_4: '#f2f2f2',
  body_bg_color_5: '#ffffff',
  body_bg_color_6: '#20242a',
  body_bg_color_7: '#2a3036',
  body_bg_color_8: '#000000',

  gradient_color_1: ['#1E3D8E', '#1E3D8E'],
  gradient_color_2: ['#6f0091', '#f02b3a'],
  gradient_color_3: ['#e00000', '#fdb725'],
  gradient_color_4: ['#198300', '#5de000'],
  gradient_color_5: ['#1445b9', '#47c7ec'],
  gradient_color_6: ['#142E8C', '#1445b9'],
};

export {calculateTheme};
