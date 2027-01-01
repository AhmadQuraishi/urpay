// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import IconsV2 from '../IconsV2';
import CountriesISO from 'country-iso-2-to-3';
import { useAsset } from '../IconsV2/helper';
import { View } from 'react-native';

type Props = {
  countryIsoCode: string,
  size?: number,
  style?: Object,
  type: 'rect' | 'flat',
};

const Flag = ({ size = 16, ...props }: Props): * => {
  const { countryIsoCode, style } = props;

  const countryCode =
    countryIsoCode?.length === 2
      ? CountriesISO(countryIsoCode)
      : countryIsoCode;

  let name = `flags#${props.type === 'rect' ? 'rect#' : ''}${countryCode}`;

  let [IconView, source, customStyle] = useAsset({
    name: name,
    style: {},
  });

  if (source === null) {
    name = `flags#rect#${countryCode}`;
  }

  return (
    <View
      style={{
        ...{
          borderRadius:
            source === null && props.type === 'flat' ? 25 : undefined,
        },
        overflow: 'hidden',
      }}
    >
      <IconsV2
        {...getTestId('IconsV2.7e6fd20f-309f-440e-8f43-1598b2a4ce48')}
        name={name}
        height={size ?? 16}
        width={size ?? 16}
        style={[style, { flexShrink: 1 }]}
      />
    </View>
  );
};

export default React.memo(Flag);
