import {useEffect, useMemo, useState} from 'react';
import {Util} from 'urpay/utils';
import mem from './mem';
import {Image, View} from 'react-native';
import {SvgXml} from 'react-native-svg';
import languageUtil from 'urpay/utils/languageUtil';
import {AppStylesV2} from 'src/AppV2.style';
import { useUserTier } from 'src/v2/features/dashboard/utils/util';

export const getMetaData = (name) => {
  const iconNames = {
    URPay: {
      fileName: name,
      style: {
        transform: [
          {
            rotateZ: '-90deg',
          },
        ],
      },
    },
    Back: {
      fileName: name,
      style: {
        transform: [
          {
            rotateZ: languageUtil.isRTL() ? '180deg' : '0deg',
          },
        ],
      },
    },

    GetStarted: {
      fileName: 'GetStarted',
      style: {
        transform: [
          {
            rotateZ: languageUtil.isRTL() ? '180deg' : '0deg',
          },
        ],
      },
    },

    NextOnboarding: {
      fileName: 'NextOnboarding',
      style: {
        transform: [
          {
            rotateZ: languageUtil.isRTL() ? '180deg' : '0deg',
          },
        ],
      },
    },

    RightArrowCard: {
      fileName: 'DownArrow',
      style: {
        transform: [
          {
            rotateZ: '90deg',
          },
        ],
      },
    },
    RightArrowCardUp: {
      fileName: 'DownArrow',
      style: {
        transform: [
          {
            rotateZ: '270deg',
          },
        ],
      },
    },
    LeftArrow: {
      fileName: 'DownArrow',
      style: {
        transform: [
          {
            rotateZ: languageUtil.isRTL() ? '270deg' : '90deg',
          },
        ],
      },
    },
    MoreVertical: {
      fileName: 'More',
      style: {
        transform: [
          {
            rotate: '90deg',
          },
        ],
      },
    },
    MoreMenuFilledVertical: {
      fileName: name,
      style: {
        transform: [
          {
            rotate: '90deg',
          },
        ],
      },
    },
    ArrowLeft: {
      fileName: name,
      style: {
        transform: [
          {
            rotateZ: languageUtil.isRTL() ? '180deg' : '0deg',
          },
        ],
      },
    },
    UpArrow: {
      fileName: 'DownArrow',
      style: {
        transform: [
          {
            rotateZ: '180deg',
          },
        ],
      },
    },
    ArrowRight: {
      fileName: 'DownArrow',
      style: {
        transform: [
          {
            rotateZ: languageUtil.isRTL() ? '90deg' : '270deg',
          },
        ],
      },
    },
    RightArrow: {
      fileName: 'DownArrow',
      style: {
        transform: [
          {
            rotateZ: languageUtil.isRTL() ? '90deg' : '270deg',
          },
        ],
      },
    },
    ForwardArrow: {
      fileName: name,
      style: {
        transform: [
          {
            rotateZ: languageUtil.isRTL() ? '180deg' : '0deg',
          },
        ],
      },
    },
    ArrowRightV3: {
      fileName: name,
      style: {
        transform: [
          {
            rotateZ: languageUtil.isRTL() ? '180deg' : '0deg',
          },
        ],
      },
    },
    NextIcon: {
      fileName: name,
      style: {
        transform: [
          {
            rotateX: languageUtil.isRTL() ? '180deg' : '0deg',
          },
        ],
      },
    },
    UrpayWhiteCorner: {
      fileName: name,
    },
  };

  return iconNames[name] || {fileName: name, style: {}};
};

export const loadAssets = async (path, setXML) => {
  const xml = mem.get(path);
  const isIOS = Util.Functions.IsIOS();
  if (xml) {
    setXML(xml);
    return;
  }

  var RNFS = require('react-native-fs');

  RNFS[isIOS ? 'readFile' : 'readFileAssets'](path, 'utf8')
    .then((data) => {
      setXML(data);
      mem.set(path, data);
    })
    .catch((err) => {
      console.error('loadAssets', err);
    });
};

export const useAsset = (props) => {
  const {width, height, style, isActive, name = '', isV1} = props;
  const isIOS = Util.Functions.IsIOS();
  let iconName = name;
  // Change Icon based on the "isActive" status by appending a 'W' to the icon's name.
  if (typeof isActive !== 'undefined') {
    iconName = !isActive ? name : 'W' + name;
  }

  const customIcon = useMemo(() => getMetaData(iconName), [name]) || {};

  const {fileName, style: customStyle} = customIcon;
  const tier = useUserTier();
  // NATIVE_ASSETS is populated asynchronously (see mem.ts), so it can be
  // empty on the first render. Subscribe to it so the icon re-renders once
  // the asset map becomes available instead of staying blank.
  const [assetsMap, setAssetsMap] = useState<Record<string, any>>(
    () => mem.get('NATIVE_ASSETS') || {}
  );

  useEffect(() => {
    const current = mem.get('NATIVE_ASSETS');
    if (current) {
      setAssetsMap(current);
      return;
    }
    const unsubscribe = mem.subscribe('NATIVE_ASSETS', (map) => {
      setAssetsMap(map || {});
    });
    return unsubscribe;
  }, []);

  let asset =
    (isV1 && assetsMap['v1#' + fileName.toLocaleLowerCase()])
    ||
    assetsMap[
       fileName.toLocaleLowerCase() + `#${tier}` + (AppStylesV2.isDark ? '@dark' : '@light')
    ]  ||
    assetsMap[
     fileName.toLocaleLowerCase() + `#${tier}`
    ]  ||
    assetsMap[
      fileName.toLocaleLowerCase() + (AppStylesV2.isDark ? '@dark' : '@light')
    ] ||
    assetsMap[fileName.toLocaleLowerCase()];

  const path = asset?.path;
  const isSVG = path?.includes('.svg');
  const [xml, setXML] = useState(mem.get(path));

  useEffect(() => {
    if (isSVG && !!asset && !!path) {
      loadAssets(path, setXML);
    }
  }, [name, path, isSVG]);

  if (!asset) {
    return [View, null, [style, {width, height}]];
  }

  const IconView = isSVG ? SvgXml : Image;
  const source = isSVG
    ? {xml}
    : {
        source: {
          uri: isIOS ? path : `asset:/${path.replace(/#/g, '%23')}`,
          ...(props.headers && {headers: props.headers}),
        },
      };

  return [IconView, source, customStyle];
};
