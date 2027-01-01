import React from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Util } from 'src/util';

import Button from 'src/v2/components/atoms/button';
import BankCard from 'src/v2/components/molecules/bankCard';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
interface ICardRowProps {
  index: number;
  expandedIndex: number | null;
  onPress: () => void;
  onManage: () => void;
  onSelect: () => void;
  bankCardProps: any;
  showButtonsAlways?: boolean;
}

const CardRow: React.FC<ICardRowProps> = ({ index, expandedIndex, onPress, onManage, onSelect, bankCardProps, showButtonsAlways = false }) => {
  const viewStyle = useStyle(styles);
  const isExpanded = expandedIndex === index;
  const hasSelection = expandedIndex !== null && expandedIndex >= 0;
  const shouldShowButtons = isExpanded || showButtonsAlways;
  const cardHeight = bankCardProps?.height || 212;

  // Base stacked layout: overlap cards; top card anchored at 0
  const COLLAPSE_OVERLAP = 55; // px each card overlaps the previous one
  // Ensure index 0 is front-most and at base; higher index appears behind (lower z) and slightly lower top
  const collapsedTop = index * COLLAPSE_OVERLAP; // 0, 55, 110...
  const top = useSharedValue(collapsedTop);

  // Target positions
  const screenHeight = Util.Functions.GetDeviceDimensions().height;
  const bottomTarget = Math.max(0, screenHeight - (2*cardHeight - COLLAPSE_OVERLAP * index)); // keep visible near bottom

  // Update on selection state
  if (hasSelection) {
    if (isExpanded) {
      top.value = withSpring(0, { damping: 18, stiffness: 160 });
    } else {
      top.value = withSpring(bottomTarget, { damping: 18, stiffness: 160 });
    }
  } else {
    // Restore to overlapped stack
    top.value = withSpring(collapsedTop, { damping: 18, stiffness: 160 });
  }

  const containerStyle = useAnimatedStyle(() => {
    return {
      position: 'absolute',
      left: 0,
      transform: [{ translateX: 0 }],
      right: 0,
      top: top.value,
      zIndex: isExpanded ? 1000 :  index, // index 0 in front in collapsed,
      width: bankCardProps.width,
      height: bankCardProps.height,
    } as any;
  }, [index, isExpanded]);

  return (
    <Animated.View style={[containerStyle]}> 
      <BankCard {...bankCardProps} onPress={onPress} width={bankCardProps.width} height={bankCardProps.height} />
      {shouldShowButtons && (
        <View style={viewStyle.buttonContainer}>
          <Button type={'secondary_default'} label={{ key: 'ManageCards.Button' }} onPress={onManage} style={viewStyle.buttonRow} appearance='button_medium' />
          <Button type={'primary_default'} label={{ key: 'SelectCard.Button' }} onPress={onSelect} style={viewStyle.buttonRow} appearance='button_medium' />
        </View>
      )}
    </Animated.View>
  );
};

export default React.memo(CardRow);


