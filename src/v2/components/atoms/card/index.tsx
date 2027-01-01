import React, {useCallback, useMemo} from 'react';
import {Pressable, ViewStyle, StyleProp} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {CARD_SHADOW_STYLES} from './constants';
import View from '../view';
import {LabelTranslationType} from '../text';
import {analytics} from 'src/analytics';
import {getAnalyticsLabel} from 'src/analytics/utils';

interface ICardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  type?: keyof typeof CARD_SHADOW_STYLES;
  activeOpacity?: number;
  skeleton?: boolean;
  analyticsLabel?: LabelTranslationType;
}

const Card: React.FC<ICardProps> = ({
  children,
  onPress,
  style,
  type = CARD_SHADOW_STYLES.M,
  activeOpacity = undefined,
  skeleton,
  analyticsLabel,
}) => {
  const viewStyle = useStyle(styles);

  const containerStyle = useMemo(() => {
    return [viewStyle.container, style]; // removed so we dont have shadows anymore !!
  }, [viewStyle, type, style]);

  const handlePress = useCallback(() => {
    if (!onPress) {
      return;
    }
    
    const label = getAnalyticsLabel(analyticsLabel);
    if (label) {
      analytics.onButtonPress(label);
    }

    return onPress();
  }, [analyticsLabel, onPress]);

  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      activeOpacity={activeOpacity}
      onPress={handlePress}
      style={containerStyle}
      skeleton={skeleton}>
      {children}
    </Container>
  );
};

export default React.memo(Card);
