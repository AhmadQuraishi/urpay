import {View, ViewStyle} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Text from '../../atoms/text';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import React, {useMemo} from 'react';

interface ISuggestedAmountsProps {
  onSelect: (value: string | number) => void;
  style?: ViewStyle;
  amounts?: Array<string | number>;
  color?: string;
}

const SuggestedAmounts: React.FC<ISuggestedAmountsProps> = ({
  style,
  color,
  amounts = [100, 150, 200, 500],
  onSelect,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyles = useStyle(styles);

  const styleMainView = useMemo(() => {
    return [viewStyles.container, style];
  }, [style]);

  return (
    <View style={styleMainView}>
      {amounts?.map?.((amnt, index) => {
        return (
          <TouchableOpacity
            onPress={onSelect.bind(this, amnt)}
            style={viewStyles.buttonContainer}>
            <View style={[viewStyles.itemContainer]}>
              <Text
                label={amnt.toString()}
                textSize={'S'}
                color={color || AppStylesV2.content_action_light}
                weight={'bold'}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default React.memo(SuggestedAmounts);
