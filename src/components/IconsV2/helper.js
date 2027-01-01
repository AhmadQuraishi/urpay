import {useEffect, useMemo, useState} from 'react';
import {Util} from 'urpay/utils';
import mem from './mem';
import {Image, Image as ReactImg, View} from 'react-native';
import {SvgXml} from 'react-native-svg';
import languageUtil from 'urpay/utils/languageUtil';
import {AppStylesV2} from 'src/AppV2.style';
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

  let assetsMap = mem.get('NATIVE_ASSETS')||{};
  const fileNameLower = fileName ? fileName.toLocaleLowerCase() : '';
  let asset =
    (isV1 && assetsMap['v1#' + fileNameLower]) ||
    assetsMap[fileNameLower + (AppStylesV2.isDark ? '@dark' : '@light')] ||
    assetsMap[fileNameLower];

  const path = asset?.path;
  const isSVG = path?.includes('.svg');
  const [xml, setXML] = useState(mem.get(path));

  useEffect(() => {
    if (isSVG && !!asset && !!path) {
      loadAssets(path, setXML);
    }
  }, [name]);

  if (!asset) {
    return [View, null, [style, {width, height}]];
  }

  const IconView = isSVG ? SvgXml : Image;
  const source = isSVG
    ? {xml}
    : {
        source: {
          uri: (isIOS ? '' : 'asset:/') + path,
          ...(props.headers && {headers: props.headers}),
        },
      };

  return [IconView, source, customStyle];
};
