import { useCallback, useMemo, useRef, useState } from 'react';
import { NativeSyntheticEvent, NativeScrollEvent, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import { useTheme } from 'src/Theme/useTheme';
import { getSavedCards } from 'src/redux/redux.selectors/SavedCards.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { mmkvStorage } from 'src/hooks';
import { Util } from 'src/util';

const useController = () => {
  const navigation = useNavigation();
  const { AppStylesV2 } = useTheme();
  const savedCards = useSelector(getSavedCards);
  const { width } = Util.Functions.GetDeviceDimensions();
  const listRef = useRef<FlatList | null>(null);
  const itemWidth = useMemo(() => width - 32, [width]);

  const slides = useMemo(
    () => [
      { id: 0, image: 'howItWorksFirst' },
      { id: 1, image: 'howitWorksSecond' },
      { id: 2, image: 'howItWorksFirst' },
    ],
    []
  );

  const stepLabels = useMemo(
    () => [
      'neoC&P.H2Set.Step1',
      'neoC&P.H2Set.Step2',
      'neoC&P.H2Set.Step3',
    ],
    []
  );

  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const listOffsetRef = useRef(0);

  const setSelected = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    listOffsetRef.current = x;
    const index = Math.round(x / width);
    if (index !== selectedIndex) setSelectedIndex(index);
  }, [width, selectedIndex]);

  const isLast = useMemo(
    () => selectedIndex >= slides.length - 1,
    [selectedIndex, slides.length]
  );

  const onNext = useCallback(() => {
    if (!isLast) {
      const nextIndex = Math.min(selectedIndex + 1, slides.length - 1);
      // Rely on parent FlatList's snapToInterval; just setSelected
      setSelected(nextIndex);
      return;
    }
    // Mark tutorial as seen
    mmkvStorage.set(Util.Constants.MMKV_KEYS.AUTO_TOPUP_ONBOARDED, true);
    const hasSaved = Array.isArray(savedCards) && savedCards.length > 0;
    if (hasSaved) {
      (navigation as any).navigate(PrivateRoutes.TOPUP.SELECT_CARD as never);
    } else {
      (navigation as any).navigate(PrivateRoutes.TOPUP.SCAN_CARD as never);
    }
  }, [isLast, selectedIndex, slides.length, navigation, savedCards, setSelected]);

  const headerProps = useMemo(() => ({
    closeIndicator: 'POP' as const,
    headerLabel: { key: 'neoC&P.H2Set.Title1' },
  }), [navigation]);


  const onNextPress = useCallback(() => {
    if (!isLast) {
      const nextIndex = selectedIndex + 1;
      listRef.current?.scrollToOffset({
        offset: itemWidth * nextIndex,
        animated: true,
      });
      return;
    }
    onNext();
  }, [isLast, selectedIndex, itemWidth, onNext]);


  return {
    AppStylesV2,
    width,
    slides,
    selectedIndex,
    setSelected,
    onScroll,
    onNext,
    headerProps,
    listRef,
    itemWidth,
    onNextPress,
    isLast,
    stepLabels,
  };
};

export default useController;


