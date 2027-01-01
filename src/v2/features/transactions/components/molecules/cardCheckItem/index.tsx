import React, {useMemo, useCallback} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import CheckView from 'src/v2/components/atoms/checkView';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import styles from './style';
import Image from 'src/v2/components/atoms/media/image';
import Card from 'src/v2/components/atoms/card';

interface ICardCheckItemProps {
  imageName: string;
  text: string;
  checked: boolean;
  onChange: (val: boolean) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const CardCheckItem: React.FC<ICardCheckItemProps> = ({
  imageName,
  text,
  checked,
  onChange,
  disabled = false,
  style,
}) => {
  const viewStyle = useStyle(styles);

  const combineStyle = useMemo(
    () => [viewStyle.container, checked && viewStyle.enableCheck, disabled && viewStyle.disabled, style],
    [viewStyle.container, viewStyle.enableCheck, checked, disabled, style]
  );

  const handlePress = useCallback(() => {
    if (!disabled) {
      onChange(!checked);
    }
  }, [checked, onChange, disabled]);

  const handleCheckChange = useCallback((val: boolean) => {
    if (!disabled) {
      onChange(val);
    }
  }, [onChange, disabled]);

  return (
    <Card style={combineStyle} onPress={handlePress}>
      <View style={viewStyle.row}>
        <Image
          name={imageName}
          sourceType="image"
          width={35}
          height={35}
          resizeMode="contain"
          placeholder="default-placeholder"
        />

        <Text label={text} textSize="S" />
      </View>

      <CheckView checked={checked} onChange={handleCheckChange} />
    </Card>
  );
};

export default React.memo(CardCheckItem);
