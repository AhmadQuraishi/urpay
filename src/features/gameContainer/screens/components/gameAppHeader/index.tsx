import React from 'react';
import Text from 'src/components/TextV2/TextV2';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { useTheme } from 'src/Theme/useTheme';
import IconsV2 from 'src/components/IconsV2';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  position?: 'relative' | 'absolute';
  headerText: string;
  leftIcon?: {
    name: string;
    action: any;
  };
  rightIcon?: {
    name: string;
    action: any;
  };
};
const GameAppHeader = ({
  headerText,
  leftIcon,
  rightIcon,
  position,
}: Props) => {
  const style = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ paddingTop:  top - 18 }}>
      <View
        style={
          position === 'relative'
            ? [style.relativeContainer]
            : [style.absoluteContainer]
        }
      >
        {leftIcon ? (
          <TouchableOpacity
            onPress={() => {
              leftIcon.action();
            }}
            style={[style.iconContainer, { height: 34, width: 34 }]}
          >
            <IconsV2
              name={leftIcon.name}
              height={18}
              width={18}
              fill={AppStylesV2.header_action_icon_fill}
            />
          </TouchableOpacity>
        ) : (
          <View style={{ height: 34, width: 34 }} />
        )}

        <Text
          size={'16'}
          style={style.headerText}
          color={AppStylesV2.content_inverted}
        >
          {headerText}
        </Text>

        {rightIcon ? (
          <TouchableOpacity
            onPress={rightIcon.action}
            style={[style.iconContainer, { height: 34, width: 34 }]}
          >
            <IconsV2
              name={rightIcon.name}
              height={18}
              width={18}
              fill={AppStylesV2.header_action_icon_fill}
            />
          </TouchableOpacity>
        ) : (
          <View style={{ height: 34, width: 34 }} />
        )}
      </View>
    </View>
  );
};

export default GameAppHeader;
