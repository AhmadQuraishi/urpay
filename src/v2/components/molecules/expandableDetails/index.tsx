import React, { useCallback, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import View from 'src/v2/components/atoms/view';
import type { ICellViewProps } from 'src/v2/components/molecules/cellView';
import CellView from 'src/v2/components/molecules/cellView';
import KeyValCellView from 'src/v2/components/molecules/KeyValCellView';
import type { IKeyValViewProps } from 'src/v2/components/molecules/KeyValCellView';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';

export interface IExpandableDetailsProps {
  headerProps: ICellViewProps;
  details: IKeyValViewProps[];
  defaultExpanded?: boolean;
}

const ExpandableDetails: React.FC<IExpandableDetailsProps> = ({
  headerProps,
  details,
  defaultExpanded = false,
}) => {
  const { AppStylesV2 } = useTheme();
  const viewStyle = useStyle(styles);
  const [expanded, setExpanded] = useState(defaultExpanded);
  const contentHeight = useSharedValue(0);
  const animatedHeight = useSharedValue(0);
  const iconRotation = useSharedValue(defaultExpanded ? 180 : 0);

  const onDetailsLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const height = event.nativeEvent.layout.height;
      contentHeight.value = height;
      if (expanded) {
        animatedHeight.value = withTiming(height, { duration: 220 });
      }
    },
    [animatedHeight, contentHeight, expanded]
  );

  const toggleExpanded = useCallback(() => {
    const nextExpanded = !expanded;
    setExpanded(nextExpanded);
    animatedHeight.value = withTiming(nextExpanded ? contentHeight.value : 0, {
      duration: 220,
    });
    iconRotation.value = withTiming(nextExpanded ? 180 : 0, { duration: 220 });
  }, [animatedHeight, contentHeight, expanded, iconRotation]);

  const contentStyle = useAnimatedStyle(() => ({
    height: animatedHeight.value,
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${iconRotation.value}deg` }],
  }));

  return (
    <Card style={viewStyle.card}>
      <CellView
        {...headerProps}
        onPress={toggleExpanded}
        trailingView={
          <Animated.View style={iconStyle}>
            <Icon
              name="downArrow"
              fill={AppStylesV2.primary}
              width={20}
              height={20}
            />
          </Animated.View>
        }
      />
      <Animated.View style={[viewStyle.expandableContent, contentStyle]}>
        <View style={viewStyle.detailsContent}>
          <View style={viewStyle.divider} />
          {details.map((detail) => (
            <KeyValCellView key={detail.id} {...detail} />
          ))}
        </View>
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        onLayout={onDetailsLayout}
        style={viewStyle.measurementContainer}
      >
        <View style={viewStyle.detailsContent}>
          {details.map((detail) => (
            <KeyValCellView key={detail.id} {...detail} />
          ))}
        </View>
      </Animated.View>
    </Card>
  );
};

export default React.memo(ExpandableDetails);
