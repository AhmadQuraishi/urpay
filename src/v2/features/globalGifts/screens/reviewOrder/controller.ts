import {useCallback, useMemo, useRef} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useSelector} from 'react-redux';
import {getUserCurrentBalance} from 'urpay/redux/redux.selectors';
import type {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import languageUtil from 'src/util/languageUtil';
import type {CountryItem} from 'src/util/types.remote-config';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {IFeaturedProduct} from 'src/v2/features/globalGifts/components/FeaturedProductCard';
import type {IReceiverDetailsValues} from 'src/v2/features/globalGifts/screens/receiverDetails/controller';

const getCountryName = (country?: CountryItem): string =>
  (country && languageUtil.GetCountryValue(country.code, country.name_en)) ||
  country?.name_en ||
  country?.code ||
  '';

// Masks all but the last 3 digits of the mobile number, e.g. +966 50 •••• 123
const maskMobileNumber = (mobileNumber: string): string => {
  if (!mobileNumber || mobileNumber.length <= 3) {
    return mobileNumber ?? '';
  }
  const visibleStart = mobileNumber.slice(0, -7);
  const visibleEnd = mobileNumber.slice(-3);
  return `${visibleStart} •••• ${visibleEnd}`;
};

const useController = () => {
  const {params} = useRoute<any>();
  const navigation = useNavigation<any>();
  const currentBalance = useSelector(getUserCurrentBalance);
  const insufficientBalanceModalRef = useRef<BottomSheetRef>(null);
  const product: IFeaturedProduct | undefined = params?.product;
  const country: CountryItem | undefined = params?.country;
  const receiver: IReceiverDetailsValues | undefined = params?.receiver;
  const orderId: string | undefined = params?.orderId;
  const externalFees: number = params?.externalFees ?? 0;
console.log('tamimi===>externalFees:', externalFees);
  const countryName = useMemo(() => getCountryName(country), [country]);

  const receiverName = useMemo(
    () =>
      receiver ? `${receiver.firstName} ${receiver.lastName}`.trim() : '',
    [receiver]
  );

  const shippingAddressLabel = useMemo(
    () => `${receiver?.city ?? ''}, ${countryName}`.replace(/^, /, ''),
    [receiver?.city, countryName]
  );

  const maskedMobileNumber = useMemo(
    () => maskMobileNumber(receiver?.mobileNumber ?? ''),
    [receiver?.mobileNumber]
  );

  const giftMessage = useMemo(
    () => (receiver?.addMessage ? receiver?.message : undefined),
    [receiver?.addMessage, receiver?.message]
  );

  const productsAmount = product?.amount ?? 0;
  const totalAmount = useMemo(
    () => productsAmount + (product?.shipping ?? 0) + externalFees,
    [productsAmount, product?.shipping, externalFees]
  );

  const editShippingAddress = useCallback(() => {
    navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.RECEIVER_DETAILS, {
      product,
      country,
      receiver,
    });
  }, [navigation, product, country, receiver]);

  const editGiftMessage = editShippingAddress;

  const onNext = useCallback(async () => {
    if (!product || !receiver || !orderId) {
      return;
    }
    if (Number(currentBalance) < totalAmount) {
      insufficientBalanceModalRef.current?.open();
      return;
    }
    navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.OTP, {
      product,
      country,
      receiver,
      orderId,
    });
  }, [navigation, product, country, receiver, orderId, currentBalance, totalAmount]);

  return {
    product,
    country,
    receiverName,
    shippingAddressLabel,
    maskedMobileNumber,
    giftMessage,
    productsAmount,
    shippingFees: product?.shipping,
    externalFees,
    totalAmount,
    currency: product?.currency ?? 'SAR',
    editShippingAddress,
    editGiftMessage,
    onNext,
    insufficientBalanceModalRef,
  };
};

export default useController;
