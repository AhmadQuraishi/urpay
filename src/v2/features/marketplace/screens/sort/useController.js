// @flow

import {useTranslation} from 'react-i18next';
import type {SearchSortController} from './types';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type {AmountFilter} from 'src/v2/features/marketplace/components/AmountSlider/types';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils/index';
import {MAX_PRICE_RANGE} from './types';
import {debounce} from 'lodash';
const useController = (): SearchSortController => {
  const {AppStylesV2} = useTheme();

  const {t} = useTranslation();
  const route = useRoute();
  const {priceRange} = Util.RemoteConfig.getMarketplaceConfig() ?? {};
  const {sourceScreen, prevSelectedOption, prevAmountFilter, prevRouteParams} =
    route?.params ?? {};

  const [selectedItem, setSelectedItem] = useState<'ASC' | 'DESC'>(
    prevSelectedOption
  );

  const [amountFilter, setAmountFilter] = useState<AmountFilter>(
    prevAmountFilter ?? {min: 0, max: priceRange.max ?? MAX_PRICE_RANGE}
  );

  const amountSliderRef = useRef(null);

  const navigation = useNavigation();

  const navigateBackWithParams = useCallback(
    ({
      selectedOption,
      selectedAmountFilter,
    }: {
      selectedOption?: string,
      selectedAmountFilter: AmountFilter,
    }) => {
      if (sourceScreen) {
        navigation.navigate(sourceScreen, {
          ...prevRouteParams,
          option: selectedOption,
          amountFilter: selectedAmountFilter,
        });
      } else {
        navigation.goBack();
      }
    },
    [sourceScreen]
  );

  const primaryButton = useMemo(() => {
    return {
      text: t('Apply.Button'),
      onPress: () => {
        navigateBackWithParams({
          selectedOption: selectedItem,
          selectedAmountFilter: amountFilter,
        });
      },
    };
  }, [t, navigateBackWithParams, selectedItem, amountFilter]);

  const secondaryButton = useMemo(() => {
    return {
      text: t('Cancel.Button'),
      onPress: () =>
        navigateBackWithParams({
          selectedOption: prevSelectedOption,
          selectedAmountFilter: prevAmountFilter,
        }),
    };
  }, [navigateBackWithParams, prevAmountFilter, prevSelectedOption, t]);

  const options = useMemo(() => {
    return [
      {
        label: t('DigitalPro.Sort.Option1'),
        value: 'ASC',
      },
      {
        label: t('DigitalPro.Sort.Option2'),
        value: 'DESC',
      },
    ];
  }, []);

  const endActions = useMemo(() => {
    return [
      {
        icon: 'Cross',
        iconFill: AppStylesV2.primary,
        onPress: () =>
          navigateBackWithParams({
            selectedOption: prevSelectedOption,
            selectedAmountFilter: prevAmountFilter,
          }),
      },
    ];
  }, [navigateBackWithParams, prevSelectedOption, prevAmountFilter]);

  const onAmountChanged = useCallback(
    debounce((filter: AmountFilter) => {
      setAmountFilter(filter);
    }, 500),
    []
  );

  const onSliderLayout = useCallback(() => {
    if (prevAmountFilter) {
      amountSliderRef?.current?.updateFilter(prevAmountFilter);
    }
  }, [prevAmountFilter]);
  useEffect(() => {
    return () => {
      onAmountChanged?.cancel?.(); // cancel any pending debounce calls
    };
  }, [onAmountChanged]);
  return {
    primaryButton,
    secondaryButton,
    endActions,
    selectedItem,
    setSelectedItem,
    options,
    amountSliderRef,
    onAmountChanged,
    onSliderLayout,
    priceRange,
  };
};

export default useController;
