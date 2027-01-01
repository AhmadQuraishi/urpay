import {useNavigation} from '@react-navigation/native';
import {useCallback, useState, useMemo, useEffect, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetToast, SetLoginProcessDataAction} from 'urpay/redux/redux.actions';
import {
  getMobile,
  // getUserAvailableBalance,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useGiftContext} from '../../context';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {getCartWithCartTotal} from 'src/v2/features/marketplace/digital/util/cartUtil';
import {CartType} from 'src/v2/features/marketplace/digital/util/types';
import {InitiatePaymentReqType} from 'src/v2/features/marketplace/api/marketplace.types';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {
  clearCorrelationId,
  setCorrelationId,
} from 'urpay/redux/redux.actions/MarketplaceCorrelationId';
import uuid from 'react-native-uuid';
const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {i18n} = useTranslation();
  // const availableBalance = useSelector(getUserAvailableBalance);
  const userMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);
  const {
    selectedContact,
    selectedGift,
    giftMessage,
    giftAmount,
    setIsEditing,
    giftFlowType,
    cart,
    setCart,
  } = useGiftContext();
  const {t} = useTranslation();
  const loginMobile = useSelector(getMobile);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const itemsRef = useRef<BottomSheetRef>(null);
  // Get giftTypeKey from store
  const isCashGift = giftFlowType === 'Cash';
  // Get amount from context
  const amount = giftAmount || '0';

  // Get contact name based on current language
  const contactName = useMemo(() => {
    if (!selectedContact) {
      return '';
    }
    if (selectedContact.fullName) {
      return selectedContact.fullName;
    }
    if (selectedContact.name) {
      return i18n.language === 'ar'
        ? selectedContact.name.ar
        : selectedContact.name.en;
    }
    return selectedContact.mobile || '';
  }, [selectedContact, i18n.language]);

  // Get contact initials for avatar
  const contactInitials = useMemo(() => {
    if (!contactName) {
      return '?';
    }
    const parts = contactName.trim().split(/\s+/);
    const first = parts[0]?.[0] || '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] || '' : '';
    return `${first}${last}`.toUpperCase() || '?';
  }, [contactName]);

  // Edit handlers
  const handleEditRecipient = useCallback(() => {
    setIsEditing(true);
    navigation.navigate(PRV_Routes.GIFT.CONTACT_SELECTION);
  }, [navigation, setIsEditing]);

  const handleEditAmount = useCallback(() => {
    setIsEditing(true);
    navigation.navigate(PRV_Routes.GIFT.ENTER_AMOUNT);
  }, [navigation, setIsEditing]);

  const handleEditOccasion = useCallback(() => {
    setIsEditing(true);
    navigation.navigate(PRV_Routes.GIFT.GIFT_CATEGORY);
  }, [navigation, setIsEditing]);

  const handleEditMessage = useCallback(() => {
    setIsEditing(true);
    navigation.navigate(PRV_Routes.GIFT.MESSAGE);
  }, [navigation, setIsEditing]);

  // Handle confirm and generate OTP
  const handleConfirm = useCallback(async () => {
    navigation.navigate(PRV_Routes.GIFT.OTP, {amount});
  }, [amount, navigation]);

  const handleStoreConfirm = useCallback(async () => {
    try {
      // if (cart.cartTotal?.total > availableBalance) {
      //   insufficientBalanceModalRef.current?.open();
      //   return;
      // }
      setIsSubmitting(true);
      const correlationId = uuid.v1();
      dispatch(setCorrelationId(correlationId));
      const giftData = {
        occasion_code: `${selectedGift?.giftTypeId}-${selectedGift?.themeData.themeId}`,
        occasion_description: selectedGift?.giftTypeKey,
        banner_code: selectedGift?.giftTypeKey,
        phone_number: selectedContact?.mobile ?? '',
        wallet_party_id: selectedContact?.partyId ?? '',
        gift_message: giftMessage ?? '',
      };
      let initPaymentData: InitiatePaymentReqType = {
        sourceConusmerWalletNumber: userWallets[0].id,
        mobileNumber: userMobile,
        is_gift: true,
        gift_data: giftData,
      };

      const res = await API.API_Calls.Store.initiatePayment(
        initPaymentData,
        {buy_now: CartType.Normal},
        correlationId
      );
      if (res.withError === true) {
        dispatch(clearCorrelationId());
        setIsSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
        setIsSubmitting(false);
        return Promise.reject();
      } else {
        setIsSubmitting(false);
        // setOTPData(res.body);
        API.setHeaderData({
          otpToken: res?.body?.OTPToken,
          dmpSignature: res?.body?.signature,
        });

        navigation.navigate(PRV_Routes.GIFT.OTP, {
          OTPData: res.body,
          buyNow: CartType.Normal,
        });
      }
    } catch (e: any) {
      setIsSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
    }
  }, [
    dispatch,
    giftMessage,
    navigation,
    selectedContact,
    selectedGift,
    userMobile,
    userWallets,
  ]);
  // Gift items from store
  const giftItems = useMemo(() => {
    return cart?.items;
  }, [cart]);

  const fetchCartData = useCallback(async () => {
    setIsSubmitting(true);
    try {
      const response = await getCartWithCartTotal(CartType.Gift);
      setCart(response?.data);
      setIsSubmitting(false);
    } catch (e: any) {
      setIsSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  }, [dispatch, setCart]);
  const openProductDetails = useCallback(() => {
    itemsRef.current?.open();
  }, [itemsRef]);

  useEffect(() => {
    if (giftFlowType === 'Store') {
      fetchCartData();
    }
  }, [fetchCartData, giftFlowType]);
  // Amount details data - KEY_VAL_CELL_VIEW type
  const cashAmountDetailsData = useMemo(
    () => [
      {
        id: 'subtotal',
        title: {key: 'neopGifts.Confirmation.Label1'},
        amount: parseFloat(amount),
        currency: 'SAR',
      },
      {
        id: 'vat',
        title: {key: 'neopGifts.Confirmation.Label2'},
        subtitle: '15%',
        amount: 0,
        currency: 'SAR',
      },
      {
        id: 'total',
        title: {key: 'neopGifts.Confirmation.Label3'},
        amount: parseFloat(amount),
        currency: 'SAR',
      },
    ],
    [amount]
  );
  const storeAmountDetailsData = useMemo(() => {
    const getAmountByCode = (code: string) => {
      return Number(
        cart?.extension_attributes?.totals?.find((item) => item.code === code)
          ?.value ?? 0
      )?.toFixed(2);
    };
    return [
      {
        id: 'subtotal',
        title: {key: 'neopGifts.Confirmation.Label1'},
        amount: getAmountByCode('subtotal'),
      },
      {
        id: 'vat',
        title: {key: 'neopGifts.Confirmation.Label2'},
        subtitle: `${getAmountByCode('tax')}%`,
        amount: getAmountByCode('tax'),
      },
      {
        id: 'total',
        title: {key: 'neopGifts.Confirmation.Label3'},
        amount: getAmountByCode('grand_total'),
      },
    ];
  }, [cart]);

  return {
    amount,
    selectedContact,
    selectedGift,
    giftMessage,
    contactName,
    contactInitials,
    cashAmountDetailsData,
    storeAmountDetailsData,
    handleStoreConfirm,
    handleConfirm,
    handleEditRecipient,
    handleEditAmount,
    handleEditOccasion,
    handleEditMessage,
    openProductDetails,
    setCart,
    setIsSubmitting,
    cart,
    isSubmitting,
    giftItems,
    isCashGift,
    itemsRef,
  };
};

export default useController;
