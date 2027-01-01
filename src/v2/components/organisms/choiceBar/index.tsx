import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import ScrollContainer from '../../atoms/scrollContainer';
import Chip from '../../atoms/chip';
import { EntitlementWrapper } from 'src/components/entitlementWrapper';
import {
  ImageStyle,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native';
import { LabelTranslationType } from '../../atoms/text';
import useController from './controller';

export interface IChoiceChipProps<T> {
  label: LabelTranslationType;
  payload: T;
  selectedIcon?: { iconName: string; iconColor?: string };
  unSelectedIcon?: { iconName: string; iconColor?: string };
  disabled?: boolean;
  style?: StyleProp<ViewStyle> & {
    imageContainerStyle: StyleProp<ViewStyle>;
    imageStyle: StyleProp<ImageStyle>;
  };
  count?: number;
  pageKey?: string;
}

export type ChoiceBarVariant = 'default' | 'segment';

export interface IChoiceBarProps<T> {
  chipsList: IChoiceChipProps<T>[];
  initialIndex?: number;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  onPress?: (payload: T) => boolean | void;
  disabled?: boolean;
  tabContent?: React.ReactNode[];
  enablePager?: boolean;
  screenWidth?: number;
  skeleton?: boolean;
  field?: any;
  form?: any;
  isFullWidth?: boolean;
  /** Variant: 'default' for horizontal scroll, 'segment' for segmented control styling */
  variant?: ChoiceBarVariant;
  bounces?: boolean;
}

function ChoiceBarInner<T>({
  chipsList,
  initialIndex = 0,
  skeleton,
  style,
  contentStyle,
  onPress,
  disabled,
  tabContent,
  field,
  form,
  isFullWidth,
  variant = 'default',
  bounces = true,
}: IChoiceBarProps<T>) {
  const viewStyle = useStyle(styles);
  const { scrollRef, chipOffsetsRef, scrollToIndex } = useController({
    chipsList,
    initialIndex,
    onPress,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const fieldName = field?.name;
  const hasFormikField = !!(form && fieldName);

  const handleClick = useCallback(
    (item: IChoiceChipProps<T>, index: number) => {
      if (index === selectedIndex) return;
      const previousIndex = selectedIndex;
      const previousChip = chipsList[previousIndex];

      setSelectedIndex(index);
      scrollToIndex(index);

      if (hasFormikField) {
        form.setFieldValue(fieldName!, item.payload);
        form.setFieldTouched(fieldName!, true);
      }

      if (typeof onPress === 'function' && onPress(item.payload) === true) {
        setSelectedIndex(previousIndex);
        scrollToIndex(previousIndex);

        if (hasFormikField && previousChip) {
          form.setFieldValue(fieldName!, previousChip.payload);
          form.setFieldTouched(fieldName!, true);
        }
      }
    },
    [chipsList, fieldName, form, hasFormikField, onPress, scrollToIndex, selectedIndex]
  );

  useEffect(() => {
    setTimeout(() => {
      if (initialIndex >= 0 && initialIndex < chipsList.length && chipsList.length > 0) {
        const selectedChip = chipsList[initialIndex];

        setSelectedIndex(initialIndex);
        scrollToIndex(initialIndex);

        if (hasFormikField && selectedChip) {
          form.setFieldValue(fieldName!, selectedChip.payload);
          form.setFieldTouched(fieldName!, true);
        }
      }
    }, 64);
  }, [chipsList, fieldName, hasFormikField, initialIndex, scrollToIndex]);

  // Styles for default variant
  const defaultContainerStyle = useMemo(() => {
    return [viewStyle.container, isFullWidth && { flexGrow: 1 }, contentStyle];
  }, [viewStyle.container, contentStyle, isFullWidth]);

  // Styles for segment variant
  const segmentContainerStyle = useMemo(() => {
    return [viewStyle.segmentContainer, style];
  }, [viewStyle.segmentContainer, style]);

  // Get chip style based on variant
  const getChipStyle = useCallback(
    (item: IChoiceChipProps<T>, isSelected: boolean) => {
      if (variant === 'segment') {
        return [
          viewStyle.segmentChip,
          !isSelected && viewStyle.segmentUnselectedChip,
        ];
      }
      return [item.style, isFullWidth && { flex: 1, alignSelf: 'auto' }];
    },
    [
      variant,
      viewStyle.segmentChip,
      viewStyle.segmentUnselectedChip,
      isFullWidth,
    ]
  );

  // Shared chip rendering logic
  const renderChips = useMemo(() => {
    return <View
      style={variant === 'segment' ? segmentContainerStyle : { flexDirection: 'row', gap: 8 }}
      onLayout={(e) => {
        chipOffsetsRef.current["container"] = e.nativeEvent.layout;
      }}
    >
      {chipsList.map((item, index) => {
        const isSelected = selectedIndex === index;
        const chipKey =
          typeof item.label === 'string'
            ? item.label
            : (item.label?.key ?? '' + index);

        const baseProps = {
          key: chipKey,
          disabled,
          skeleton,
          selected: isSelected,
          onPress: () => handleClick(item, index),
          style: getChipStyle(item, isSelected),
          imageStyle: item?.style?.imageStyle,
          imageContainerStyle: item?.style?.imageContainerStyle,
          ...item,
        };

        return (
          <EntitlementWrapper key={chipKey} pageKey={item.pageKey}>
            <View
              style={variant === 'segment' ? { flex: 1 } : undefined}
              onLayout={(e) => {
                chipOffsetsRef.current[index] = e.nativeEvent.layout.x;
              }}>
              <Chip {...baseProps} />
            </View>
          </EntitlementWrapper>
        );
      })
      }</View>
  }, [
    chipsList,
    selectedIndex,
    disabled,
    skeleton,
    variant,
    handleClick,
    getChipStyle,
  ]);

  // Container wrapper based on variant
  const ChipsContainer =
    variant === 'segment' ? (
      <>{renderChips}</>
    ) : (
      <ScrollContainer
        ref={scrollRef}
        isHorizontal
        style={style}
        bounces={bounces}
        contentStyle={defaultContainerStyle}>
        {renderChips}
      </ScrollContainer>
    );

  return (
    <>
      {ChipsContainer}
      {tabContent && <View>{tabContent?.[selectedIndex]}</View>}
    </>
  );
}

const ChoiceBar = React.memo(<T,>(props: IChoiceBarProps<T>) => (
  <ChoiceBarInner {...props} />
)) as <T>(props: IChoiceBarProps<T>) => React.ReactElement;

export default ChoiceBar;
