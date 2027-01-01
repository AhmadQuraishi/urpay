import {useCallback, useMemo, useRef, useState} from 'react';
import {Util} from 'src/util';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCardsContext} from '../../../context';
import {useTheme} from 'src/Theme/useTheme';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
} from 'react-native';
import {ISSUANCE_TYPE} from 'src/v2/features/cards/util/constants';

const useController = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollRef = useRef<ScrollView>(null);

  const {AppStylesV2} = useTheme();
  const navigation = useNavigation<any>();

  const width =
    Util.Functions.GetDeviceDimensions().width - 2 * AppStylesV2.page_padding;

  const {currentCard, setIssuanceType, setBraceletColor} = useCardsContext();

  const options = useMemo(
    () => currentCard?.issuanceOptions || [],
    [currentCard]
  );

  const onSelectColor = useCallback(() => {
    setBraceletColor({
      value: options[activeIndex]?.value,
      label: options[activeIndex]?.label,
    });
    setIssuanceType('NEW_BRACELET');
    navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.ADDRESS);
  }, [activeIndex, options]);

  const onLinkBracelet = useCallback(() => {
    setIssuanceType(ISSUANCE_TYPE.LINK_BRACELET);
    navigation.navigate(PrivateRoutes.CARDS.BRACELET.NFC);
  }, [navigation, setIssuanceType]);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setActiveIndex(index);
  };

  const scrollToIndex = (i: number) => {
    scrollRef.current?.scrollTo({x: i * width, animated: true});
    setActiveIndex(i);
  };

  return {
    options,
    activeIndex,
    width,
    scrollRef,
    onScrollEnd,
    scrollToIndex,
    onSelectColor,
    onLinkBracelet,
  };
};

export default useController;
