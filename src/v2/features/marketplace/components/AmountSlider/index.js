// @flow

import * as React from 'react';
import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {Animated, View} from 'react-native';
import type {LayoutEvent} from 'react-native/Libraries/Types/CoreEventTypes';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';
import {AmountCurrency} from 'src/components/AmountCurrency';
import SliderHandle from './SliderHandle';
import SliderText from './SliderText';
import style from './styles';
import type {AmountFilter, AmountSliderProps} from './types';
import {HANDLE_SIZE, SLIDER_WIDTH_FACTOR} from './types';

const START_FACTOR = languageUtil.isRTL() ? -1 : 1;
const END_FACTOR = languageUtil.isRTL() ? 1 : -1;
const FILTERS_EDGES_FACTOR = 0.01;
const HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_SMALL = 0.25;
const HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_LARGE = 0.5;

const AmountSlider: React$AbstractComponent<any, any> = React.forwardRef(
  (
    {
      minAmount = 0,
      maxAmount,
      onAmountChanged,
      onSliderLayout,
    }: AmountSliderProps,
    ref: any
  ) => {
    const {t} = useTranslation();
    const sliderWidth = React.useRef(0);
    const styles = useStyle(style);
    const {AppStylesV2} = useTheme();
    const startTransitionLimit = React.useRef(new Animated.Value(0)).current;
    const endTransitionLimit = React.useRef(new Animated.Value(0)).current;
    const [filter, setFilter] = React.useState({
      min: minAmount,
      max: maxAmount,
    });

    const shouldDisplayEndHandleTextBelow = useMemo(() => {
      const factor =
        filter.min.toString().length > 6 || filter.max.toString().length > 6
          ? HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_LARGE
          : HANDLES_DISTANCE_DIFFERENCE_THRESHOLD_SMALL;

      return Math.abs(filter.min - filter.max) <= maxAmount * factor;
    }, [filter, maxAmount]);

    React.useEffect(() => {
      //if you want to implement debounce implement it in parent component onAmountChanged
      //some usage may need to track the changes per frame.
      const endTransitionValue = getAnimationValue(endTransitionLimit);
      const startTransitionValue = getAnimationValue(startTransitionLimit);
      onAmountChanged?.({
        ...filter,
        endTransitionValue,
        startTransitionValue,
      });
    }, [filter, onAmountChanged]);

    React.useImperativeHandle(ref, () => ({
      updateFilter: (newFilter: AmountFilter) => {
        setFilter(newFilter);

        const sliderMinHandlePosition =
          (newFilter.min / maxAmount) * Math.max(sliderWidth.current, 1);

        const sliderMaxHandlePosition =
          sliderWidth.current -
          (newFilter.max / maxAmount) * Math.max(sliderWidth.current, 1);

        const sliderMinHandlePositionClamped = Math.min(
          Math.max(sliderMinHandlePosition, 0),
          maxAmount
        );

        const sliderMaxHandlePositionClamped = Math.min(
          Math.max(sliderMaxHandlePosition, sliderMinHandlePositionClamped),
          maxAmount
        );

        startTransitionLimit.setValue(newFilter?.startTransitionValue ?? 0);
        startTransitionLimit.extractOffset();

        endTransitionLimit.setValue(newFilter?.endTransitionValue ?? 0);
        endTransitionLimit.extractOffset();
      },
    }));

    const onLayout = React.useCallback((event: LayoutEvent) => {
      const {width} = event?.nativeEvent?.layout ?? {};
      if (sliderWidth.current !== width) {
        const maxWidth = width - 2 * HANDLE_SIZE;
        sliderWidth.current = maxWidth - SLIDER_WIDTH_FACTOR;
        onSliderLayout?.();
      }
    }, []);

    const getAnimationValue = React.useCallback(
      (animatedValue: Animated.Value) => {
        const {value, offset} = animatedValue.__getNativeConfig();
        return value + offset;
      },
      []
    );

    const calculateFilters = React.useCallback(() => {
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
        Math.max(sliderMinAmount, 0),
        maxAmount * (1 - FILTERS_EDGES_FACTOR)
      );
      const filterMaxAmount = Math.min(
        Math.max(
          sliderMaxAmount,
          0,
          filterMinAmount + maxAmount * FILTERS_EDGES_FACTOR
        ),
        maxAmount
      );

      setFilter({min: filterMinAmount, max: filterMaxAmount});
    }, [
      endTransitionLimit,
      getAnimationValue,
      startTransitionLimit,
      maxAmount,
    ]);

    const onHandleMoved = React.useCallback(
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

    const onHandleReleased = React.useCallback(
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

    return (
      <View onLayout={onLayout} style={styles.mainContainer}>
        <View style={styles.trackHolder}>
          <Animated.View
            style={{
              width: startTransitionLimit,
            }}
          />
          <View style={styles.handleHolder}>
            <SliderText amount={filter.min} side="start" />
            <SliderHandle
              onHandleMoved={(amount: number) => onHandleMoved(amount, 'start')}
              onHandleReleased={() => onHandleReleased('start')}
            />
          </View>
          <View style={styles.progressBar} />
          <View style={styles.progressTrack} />
          <View style={styles.handleHolder}>
            <SliderText
              amount={filter.max}
              side="end"
              wrapperStyle={
                shouldDisplayEndHandleTextBelow
                  ? styles.amountHolderWrapperBottom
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
        <View style={styles.textHolder}>
          <AmountCurrency
            index={0}
            currency={t('general.sar')}
            amount={minAmount}
            amountSize={14}
            currencySize={14}
            amountColor={AppStylesV2.content_paragraph}
            currencyColor={AppStylesV2.content_paragraph}
          />
          <AmountCurrency
            index={0}
            currency={t('general.sar')}
            amount={maxAmount}
            amountSize={14}
            currencySize={14}
            amountColor={AppStylesV2.content_paragraph}
            currencyColor={AppStylesV2.content_paragraph}
          />
        </View>
      </View>
    );
  }
);

export default AmountSlider;
