import * as React from 'react';
import {
  useMemo,
  useRef,
  useCallback,
  useEffect,
  forwardRef,
  useImperativeHandle,
  memo,
} from 'react';
import {useTranslation} from 'react-i18next';
import {Animated, View, LayoutChangeEvent} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';
import {AmountCurrency} from '../../../../components/AmountCurrency';
import SliderHandle from './SliderHandle';
import SliderText from './SliderText';
import style from './style';
import {
  HANDLE_SIZE,
  SLIDER_WIDTH_FACTOR,
  AmountSliderProps,
  AmountFilter,
} from './types';
import AmountLabel from '../../atoms/amountLabel';

const START_FACTOR = languageUtil.isRTL() ? -1 : 1;
const END_FACTOR = languageUtil.isRTL() ? 1 : -1;
const FILTERS_EDGES_FACTOR = 0.01;
const MIN_DIFFERENCE = 1; // Minimum allowed difference between min and max
const HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_SMALL = 0.25;
const HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_LARGE = 0.5;

interface AmountSliderRef {
  updateFilter: (newFilter: AmountFilter) => void;
  getCurrentFilter: () => AmountFilter;
}

const AmountSlider = forwardRef<AmountSliderRef, AmountSliderProps>(
  (
    {
      minAmount = 0,
      maxAmount,
      onAmountChanged,
      onSliderLayout,
      initialFilter,
    }: AmountSliderProps,
    ref
  ) => {
    const sliderWidth = useRef<number>(0);
    const stylesResult = useStyle(style);
    const {AppStylesV2} = useTheme();
    const startTransitionLimit = useRef(new Animated.Value(0)).current;
    const endTransitionLimit = useRef(new Animated.Value(0)).current;
    const isUpdatingFromInput = useRef(false);

    const [filter, setFilter] = React.useState<AmountFilter>({
      min: initialFilter?.min ?? minAmount,
      max: initialFilter?.max ?? maxAmount,
      startTransitionValue: 0,
      endTransitionValue: 0,
    });

    const shouldDisplayEndHandleTextBelow = useMemo(() => {
      const factor =
        filter.min.toString().length > 6 || filter.max.toString().length > 6
          ? HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_LARGE
          : HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_SMALL;

      return Math.abs(filter.min - filter.max) <= maxAmount * factor;
    }, [filter.min, filter.max, maxAmount]);

    const shouldDisplayStartHandleTextAbove = useMemo(() => {
      const factor =
        filter.min.toString().length > 6 || filter.max.toString().length > 6
          ? HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_LARGE
          : HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_SMALL;

      return Math.abs(filter.min - filter.max) <= maxAmount * factor;
    }, [filter.min, filter.max, maxAmount]);

    useEffect(() => {
      // Only trigger callback if not updating from input to prevent loops
      if (!isUpdatingFromInput.current) {
        const endTransitionValue = getAnimationValue(endTransitionLimit);
        const startTransitionValue = getAnimationValue(startTransitionLimit);
        onAmountChanged?.({
          ...filter,
          endTransitionValue,
          startTransitionValue,
        });
      }
    }, [filter, onAmountChanged, endTransitionLimit, startTransitionLimit]);

    useImperativeHandle(ref, () => ({
      updateFilter: (newFilter: AmountFilter) => {
        isUpdatingFromInput.current = true;

        setFilter(newFilter);

        const startPosition =
          (newFilter.min / maxAmount) * Math.max(sliderWidth.current, 1);

        const endPosition =
          ((maxAmount - newFilter.max) / maxAmount) *
          Math.max(sliderWidth.current, 1);

        const clampedStartPosition = Math.max(
          0,
          Math.min(startPosition, sliderWidth.current)
        );
        const clampedEndPosition = Math.max(
          0,
          Math.min(endPosition, sliderWidth.current)
        );

        startTransitionLimit.setValue(0);
        startTransitionLimit.setOffset(clampedStartPosition);

        endTransitionLimit.setValue(0);
        endTransitionLimit.setOffset(clampedEndPosition);

        setTimeout(() => {
          isUpdatingFromInput.current = false;
        }, 100);
      },
      getCurrentFilter: () => {
        return filter;
      },
    }));

    const positionHandles = useCallback(
      (target: {min: number; max: number}) => {
        const startPosition =
          (target.min / maxAmount) * Math.max(sliderWidth.current, 1);

        const endPosition =
          ((maxAmount - target.max) / maxAmount) *
          Math.max(sliderWidth.current, 1);

        const clampedStartPosition = Math.max(
          0,
          Math.min(startPosition, sliderWidth.current)
        );
        const clampedEndPosition = Math.max(
          0,
          Math.min(endPosition, sliderWidth.current)
        );

        startTransitionLimit.setValue(0);
        startTransitionLimit.setOffset(clampedStartPosition);

        endTransitionLimit.setValue(0);
        endTransitionLimit.setOffset(clampedEndPosition);
      },
      [maxAmount, startTransitionLimit, endTransitionLimit]
    );

    const onLayout = useCallback(
      (event: LayoutChangeEvent) => {
        const {width} = event?.nativeEvent?.layout ?? {};
        if (sliderWidth.current !== width) {
          const maxWidth = width - 2 * HANDLE_SIZE;
          sliderWidth.current = maxWidth - SLIDER_WIDTH_FACTOR;
          onSliderLayout?.();
          // Restore the saved filter's handle positions when the slider
          // (re)mounts, so reopening the sheet keeps the selected max
          // instead of resetting to the upper bound.
          positionHandles(filter);
        }
      },
      [filter, onSliderLayout, positionHandles]
    );

    const getAnimationValue = useCallback(
      (animatedValue: Animated.Value): number => {
        // Safely extract the current value and offset
        const value = (animatedValue as any)._value || 0;
        const offset = (animatedValue as any)._offset || 0;
        return value + offset;
      },
      []
    );

    console.log('maxAmount', maxAmount);
    const calculateFilters = useCallback(() => {
      const endTransitionValue = getAnimationValue(endTransitionLimit);
      const startTransitionValue = getAnimationValue(startTransitionLimit);

      const sliderMinAmount = Math.ceil(
        (startTransitionValue / Math.max(sliderWidth.current, 1)) * maxAmount
      );

      const sliderMaxAmount = Math.ceil(
        ((sliderWidth.current - endTransitionValue) /
          Math.max(sliderWidth.current, 1)) *
          maxAmount
      );

      const filterMinAmount = Math.min(
        Math.max(sliderMinAmount, minAmount),
        maxAmount - MIN_DIFFERENCE
      );
      const filterMaxAmount = Math.min(
        Math.max(sliderMaxAmount, 0, filterMinAmount + MIN_DIFFERENCE),
        maxAmount
      );

      setFilter({
        min: filterMinAmount,
        max: filterMaxAmount,
        startTransitionValue,
        endTransitionValue,
      });
    }, [
      endTransitionLimit,
      startTransitionLimit,
      maxAmount,
      getAnimationValue,
    ]);

    const onHandleMoved = useCallback(
      (amount: number, side: 'start' | 'end') => {
        const endTransitionValue = getAnimationValue(endTransitionLimit);
        const startTransitionValue = getAnimationValue(startTransitionLimit);
        switch (side) {
          case 'start':
            if (
              endTransitionValue + startTransitionValue < sliderWidth.current ||
              START_FACTOR * amount < 0
            ) {
              startTransitionLimit.setValue(START_FACTOR * amount);
            }
            break;
          case 'end':
            if (
              endTransitionValue + startTransitionValue < sliderWidth.current ||
              -END_FACTOR * amount > 0
            ) {
              endTransitionLimit.setValue(END_FACTOR * amount);
            }
            break;
        }
        calculateFilters();
      },
      [
        calculateFilters,
        endTransitionLimit,
        getAnimationValue,
        startTransitionLimit,
      ]
    );

    const onHandleReleased = useCallback(
      (side: 'start' | 'end') => {
        const endTransitionValue = getAnimationValue(endTransitionLimit);
        const startTransitionValue = getAnimationValue(startTransitionLimit);
        switch (side) {
          case 'start':
            startTransitionLimit.extractOffset();
            if (startTransitionValue < 0) {
              startTransitionLimit.setValue(0);
              startTransitionLimit.setOffset(0);
            }
            break;
          case 'end':
            endTransitionLimit.extractOffset();
            if (endTransitionValue < 0) {
              endTransitionLimit.setValue(0);
              endTransitionLimit.setOffset(0);
            }
            break;
        }
      },
      [endTransitionLimit, getAnimationValue, startTransitionLimit]
    );

    const minAmountDisplay = useMemo(
      () => (
        <AmountLabel
          currency={'SAR'}
          amount={minAmount}
          amountSize={'S'}
          currencySize={'S'}
          decimalSize={'XS'}
          textColor={AppStylesV2.content_body}
        />
      ),
      [AppStylesV2.content_body, minAmount]
    );

    const maxAmountDisplay = useMemo(
      () => (
        <AmountLabel
          currency={'SAR'}
          amount={maxAmount}
          amountSize={'S'}
          currencySize={'S'}
          decimalSize={'XS'}
          textColor={AppStylesV2.content_body}
        />
      ),
      [maxAmount]
    );

    return (
      <View onLayout={onLayout} style={stylesResult.mainContainer}>
        <View style={stylesResult.trackHolder}>
          <Animated.View
            style={{
              width: startTransitionLimit,
            }}
          />
          <View style={stylesResult.handleHolder}>
            <SliderText
              amount={filter.min}
              side="start"
              wrapperStyle={
                shouldDisplayStartHandleTextAbove
                  ? stylesResult.amountHolderWrapperTop
                  : {}
              }
            />
            <SliderHandle
              onHandleMoved={(amount: number) => onHandleMoved(amount, 'start')}
              onHandleReleased={() => onHandleReleased('start')}
            />
          </View>
          <View style={stylesResult.progressBar} />
          <View style={stylesResult.progressTrack} />
          <View style={stylesResult.handleHolder}>
            <SliderText
              amount={filter.max}
              side="end"
              wrapperStyle={
                shouldDisplayEndHandleTextBelow
                  ? stylesResult.amountHolderWrapperBottom
                  : {}
              }
            />
            <SliderHandle
              onHandleMoved={(amount: number) => onHandleMoved(amount, 'end')}
              onHandleReleased={() => onHandleReleased('end')}
            />
          </View>
          <Animated.View
            style={{
              width: endTransitionLimit,
            }}
          />
        </View>
        <View style={stylesResult.textHolder}>
          {minAmountDisplay}
          {maxAmountDisplay}
        </View>
      </View>
    );
  }
);

export default memo(AmountSlider);
