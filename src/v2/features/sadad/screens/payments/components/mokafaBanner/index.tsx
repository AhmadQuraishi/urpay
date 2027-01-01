import React, {memo, useCallback} from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';

import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';

import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';
import AppContext from 'src/util/AppContext';

import styles from './styles';

const MokafaBanner: React.FC = () => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const onCrossPress = useCallback(() => {
    AppContext.put(Util.Constants.MMKV_KEYS.SADAD_MOKAFA_GIFT, 'false', true);
  }, []);

  return (
    <View style={style.container}>
      <View style={style.content}>
        <Icon name={'RewardCup'} width={24} height={24} />
        <Text
          weight={'medium'}
          textSize={'XS'}
          label={{
            key: 'neoC&P.PaymentsMain.Hint1',
            interpolationMap: {value: 50},
          }}
          color={AppStylesV2.content_inverted}
        />
      </View>
      <TouchableOpacity hitSlop={10} onPress={onCrossPress}>
        <Icon
          name={'Cross'}
          width={12}
          height={12}
          fill={AppStylesV2.content_inverted}
        />
      </TouchableOpacity>
    </View>
  );
};

export default memo(MokafaBanner);
