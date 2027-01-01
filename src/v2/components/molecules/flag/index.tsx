import React, {useMemo} from 'react';
import CountriesISO from 'country-iso-2-to-3';
import View from 'src/v2/components/atoms/view';
import Icon from 'src/v2/components/atoms/media/icon';
import {StyleProp, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {useAsset} from '../../atoms/media/util/helper';

export interface IFlagProps {
  countryIsoCode: string; // ISO2 or ISO3
  size?: number;
  style?: StyleProp<ViewStyle>;
  type?: 'rect' | 'flat';
}

const Flag: React.FC<IFlagProps> = ({
  countryIsoCode,
  size = 16,
  style: customStyle,
  type = 'rect',
}) => {
  const style = useStyle(styles);
  const countryCode =
    countryIsoCode?.length === 2
      ? CountriesISO(countryIsoCode)
      : countryIsoCode;

  let name = `flags#${type === 'rect' ? 'rect#' : ''}${countryCode}`;

  const [_, source, __] = useAsset({
    name: name,
    style: {},
  });

  if (source === null) {
    name = `flags#rect#${countryCode}`;
  }

  const containerStyle: StyleProp<ViewStyle> = useMemo(() => {
    return [
      style,
      {
        overflow: 'hidden',
        borderRadius: type === 'flat' ? 25 : undefined,
      },
      customStyle,
      ,
    ];
  }, [type]);

  return (
    <View style={containerStyle}>
      <Icon name={name} width={size} height={size} />
    </View>
  );
};

export default React.memo(Flag);
