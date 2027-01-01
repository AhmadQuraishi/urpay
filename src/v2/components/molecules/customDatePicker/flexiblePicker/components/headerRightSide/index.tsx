import React, {memo} from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import IconsV2 from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';

type Props = {
  leftButtonAction: any;
  rightButtonAction: any;
};

const HeaderRightSide = ({leftButtonAction, rightButtonAction}: Props) => {
  const {AppStylesV2} = useTheme();

  return (
    <View style={styles.buttonsContainer}>
      <TouchableOpacity onPress={leftButtonAction}>
        <View>
          <IconsV2
            name="ArrowLeft2"
            fill={AppStylesV2.border_dark}
            height={16}
            width={16}
          />
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={rightButtonAction}>
        <View>
          <IconsV2
            name="ArrowRight2"
            fill={AppStylesV2.border_dark}
            height={16}
            width={16}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default memo(HeaderRightSide);
