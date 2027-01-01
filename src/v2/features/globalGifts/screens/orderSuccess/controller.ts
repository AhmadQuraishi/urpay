import {useCallback, useMemo, useRef, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {StackActions} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {
  getUserFirstNameAndLastNameBasedOnLang,
  getUserProfilePic,
} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {IFeaturedProduct} from 'src/v2/features/globalGifts/components/FeaturedProductCard';
import type {IGiftShareCardRef} from 'src/v2/features/globalGifts/components/GiftShareCard';
import type {IReceiverDetailsValues} from 'src/v2/features/globalGifts/screens/receiverDetails/controller';

const useController = () => {
  const navigation = useNavigation<any>();
  const {params} = useRoute<any>();
  const {t} = useTranslation();
  const senderName: string =
    useSelector(getUserFirstNameAndLastNameBasedOnLang) || '';
  const senderProfilePic: string | undefined = useSelector(getUserProfilePic);
  const shareCardRef = useRef<IGiftShareCardRef>(null);
  const [isSharing, setIsSharing] = useState(false);

  const product: IFeaturedProduct | undefined = params?.product;
  const receiver: IReceiverDetailsValues | undefined = params?.receiver;
  const giftMessage = receiver?.message ;

  const shareCardProps = useMemo(
    () => ({
      productImageUrl: product?.imageUrl,
      productName: product?.titleLabel ?? '',
      senderName,
      senderProfilePic,
      giftMessage,
    }),
    [
      product?.imageUrl,
      product?.titleLabel,
      senderName,
      senderProfilePic,
      giftMessage,
    ]
  );

  const onDone = useCallback(() => {
    navigation.dispatch(StackActions.popToTop());
  }, [navigation]);

  const onShare = useCallback(async () => {
    if (isSharing) {
      return;
    }
    setIsSharing(true);
    try {
      const uri = await shareCardRef.current?.capture();
      if (uri) {
        Util.Functions.ShareImage(t('GlobalGifts.Share.Title'), uri, 'urpay');
      }
    } finally {
      setIsSharing(false);
    }
  }, [isSharing, t]);

  const onOrderHistory = useCallback(() => {
    navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.ORDER_HISTORY);
  }, [navigation]);

  return {
    onDone,
    onShare,
    onOrderHistory,
    shareCardRef,
    shareCardProps,
    isSharing,
  };
};

export default useController;
