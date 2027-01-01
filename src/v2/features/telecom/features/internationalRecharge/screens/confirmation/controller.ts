import {useCallback, useMemo, useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets, getUserAvailableBalance} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useInternationalRechargeContext} from '../../context';
import {INTERNATIONAL_SUFFIX} from '../../../../util/constants';
import type {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import type {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {Util} from 'src/util';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';

const useController = (modalRef: React.RefObject<BottomSheetRef | null>) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const availableBalance = useSelector(getUserAvailableBalance);
  const userWallets = useSelector(getUserWallets);
  const context = useInternationalRechargeContext();
  const {t} = useTranslation();

  const {country, mobileNumber, provider, product, contact, isReorder, setProduct} = context;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [receiveDetails, setReceiveDetails] = useState<{
    receiveValue: number;
    receiveCurrency: string;
  } | null>(null);

  // Fetch product details for reorder if receiveValue is missing
  useEffect(() => {
    if (isReorder && product && !product.receiveValue) {
      getProductsByNumber();
    }
  }, [isReorder, product]);

  const getProductsByNumber = async () => {
    if (!mobileNumber || !product?.productCode) return;

    setIsLoading(true);
    try {
      const sanitizedNumber = mobileNumber.startsWith('+')
        ? mobileNumber.slice(1)
        : mobileNumber;

      const response = await API.API_Calls.HoiV2.getProductsByNumber({
        phoneNumber: sanitizedNumber,
      });

      if (response.withError === true) {
        throw response;
      }

      const item = response.body.items?.find(
        (item: any) => item.productCode === product.productCode,
      );

      if (item) {
        setReceiveDetails({
          receiveCurrency: item.receiveCurrency,
          receiveValue: item.receiveValue,
        });
        // Update product in context with receive details
        setProduct({
          ...product,
          receiveValue: item.receiveValue,
          receiveCurrency: item.receiveCurrency,
        });
      }
    } catch (e) {
      console.log('Error fetching product details:', e);
    } finally {
      setIsLoading(false);
    }
  };

  // Full mobile number with country prefix
  const fullMobileNumber = useMemo(() => {
    if (!country || !mobileNumber) return '';
    if(mobileNumber.startsWith('+')) {
      return mobileNumber;
    }
    return `+${country.prefix}${mobileNumber}`;
  }, [country, mobileNumber]);

  // Get total amount
  const totalAmount = useMemo(() => {
    return product?.productValue || 0;
  }, [product]);

  // Get receive value for display (use receiveDetails for reorder if available)
  const receiveValue = useMemo(() => {
    return receiveDetails?.receiveValue ?? product?.receiveValue ?? 0;
  }, [product, receiveDetails]);

  const receiveCurrency = useMemo(() => {
    return receiveDetails?.receiveCurrency ?? product?.receiveCurrency ?? '';
  }, [product, receiveDetails]);

  // Handle edit mobile
  const handleEditMobile = useCallback(() => {
    if(isReorder) {
      return;
    }
    (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.PHONE_NUMBER, { screenNameSuffix: INTERNATIONAL_SUFFIX });
  }, [navigation]);

  // Handle edit package
  const handleEditPackage = useCallback(() => {
    if (isReorder) {
      return;
    }
    (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.PRODUCTS, { screenNameSuffix: INTERNATIONAL_SUFFIX });
  }, [navigation]);

  // Amount Details Card (Card 1)
  const amountDetails: IKeyValViewProps[] = useMemo(() => {
    if (!product) return [];

    const details: IKeyValViewProps[] = [
      {
        id: '1',
        title: {key: 'Telecon.Confirmation.Label4'},
        amount: Util.Functions.MoneyFormat(totalAmount),
        currency: 'SAR',
      },
    ];

    return details;
  }, [product, totalAmount, receiveValue, receiveCurrency, t]);

  // Contact Details Card (Card 2) - only shown if contact selected
  const contactDetails: ICellViewProps[] = useMemo(() => {
    if (!contact) return [];
    return [
      {
        id: '1',
        avatar: {
          text: contact.name?.charAt(0) || '',
        },
        title: contact.name,
        subtitle: contact.mobile,
      },
    ];
  }, [contact]);

  // Package Details Card (Card 3)
  const packageDetails: IKeyValViewProps[] = useMemo(() => {
    if (!provider || !product) return [];

    const details: IKeyValViewProps[] = [
      {
        id: '1',
        title: {key: 'Telecon.Confirmation.Label1'},
        subtitle: provider.providerName,
      },
    ];


      details.push({
        id: '2',
        title: {key: 'neoC&P.MobilyConf.Label4'},
        subtitle: isReorder ?  fullMobileNumber : '',
        button: isReorder ? undefined : {
          id: 'edit-mobile-1',
          type: 'text_action',
          label: fullMobileNumber,
          appearance: 'button_small',
          iconName: 'OutlinedEditPen',
          onPress: handleEditMobile,
        },
      });

    if (receiveValue && receiveCurrency) {

        details.push({
          id: '3',
          title: `${t('hoi.cardamount')} (${receiveCurrency})`,
          subtitle: isReorder ? Util.Functions.MoneyFormat(receiveValue) : '',
          button: isReorder ? undefined : {
            id: 'edit-package-1',
            type: 'text_action',
            label: Util.Functions.MoneyFormat(receiveValue),
            appearance: 'button_small',
            iconName: 'OutlinedEditPen',
            onPress: handleEditPackage,
          },
        });
    }

    return details;
  }, [
    provider,
    product,
    fullMobileNumber,
    receiveValue,
    receiveCurrency,
    handleEditMobile,
    handleEditPackage,
    isReorder,
    t,
  ]);

  // Handle confirm - validate and navigate to OTP
  const handleConfirm = useCallback(async () => {
    if (!provider || !product || !country || !mobileNumber) {
      return;
    }

    // Check balance
    if (parseFloat(availableBalance) < parseFloat(String(totalAmount))) {
      modalRef.current?.open();
      return;
    }

    setIsSubmitting(true);
    try {
      const walletNumber = userWallets?.[0]?.id;
      if (!walletNumber) {
        throw new Error('Wallet not found');
      }

      // Call validate API
      const response = await API.API_Calls.HoiV2.walletToHoiTransferValidate({
        amount: {
          currency: 'SAR',
          value: totalAmount,
        },
        walletNumber,
        countryCode: country.countryCode,
        providerName: provider.providerName,
        productName: product.productName,
        productValue: receiveValue,
        destinationMobile: fullMobileNumber,
      });

      if (response.withError === true) {
        throw response;
      }

      // Store execute data in context
      context.setExecuteData(response.body);

      // Navigate to OTP
      (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.OTP, { screenNameSuffix: INTERNATIONAL_SUFFIX });
    } catch (error: any) {
      if (error.errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE) {
        modalRef.current?.open();
        return;
      }
      dispatch(SetToast(error.message || API.getErrorMessage(error.errorCode, error), 'danger'));
    } finally {
      setIsSubmitting(false);
    }
  }, [
    provider,
    product,
    country,
    mobileNumber,
    fullMobileNumber,
    totalAmount,
    receiveValue,
    availableBalance,
    userWallets,
    context,
    navigation,
    dispatch,
    modalRef,
  ]);

  const handleCrossPress = useCallback(() => {
    (navigation as any).navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  }, [navigation]);

  return {
    isSubmitting,
    isError,
    isLoading,
    isReorder,
    amountDetails,
    contactDetails,
    packageDetails,
    handleConfirm,
    handleCrossPress,
    showContactCard: !!contact,
    fullMobileNumber,
    totalAmount,
    provider,
    product,
  };
};

export default useController;

