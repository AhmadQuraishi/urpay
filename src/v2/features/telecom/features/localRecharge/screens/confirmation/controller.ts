import { useCallback, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserAvailableBalance } from 'urpay/redux/redux.selectors';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useLocalRechargeContext } from '../../context';
import type { IKeyValViewProps } from 'src/v2/components/molecules/KeyValCellView';
import type { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { IContactListSheetRef } from 'src/v2/components/templates/sheets/contactListSheet';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import languageUtil from 'urpay/utils/languageUtil';
import { CATALOGS_KEYS, PROVIDERS_SUFFIX } from '../../../../util/constants';

const useController = (
  contactListSheetRef: React.RefObject<IContactListSheetRef | null>
) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const availableBalance = useSelector(getUserAvailableBalance);
  const context = useLocalRechargeContext();
  const { t, i18n } = useTranslation();

  const {
    provider,
    amount,
    mobileNumber,
    rechargerName,
    executeData,
    product,
    setIsEditMode,
    isEditMode,
  } = context;

  const screenNameSuffix = PROVIDERS_SUFFIX[String(provider?.id)];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isError, setIsError] = useState(false);
  const insufficientBalanceModalRef = useRef<BottomSheetRef>(null);

  const isArabic = i18n.language === 'ar';

  const isQuickNet = useMemo(() => {
    return product?.type === CATALOGS_KEYS.DATA;
  }, [product]);

  const isSawaPackages = useMemo(() => {
    return product?.type === CATALOGS_KEYS.VOICE_AND_DATA;
  }, [product]);

  // Get total with VAT from executeData
  const totalWithVat = useMemo(() => {
    if (!executeData?.TotalTransactionAmount?.value) {
      return amount || 0;
    }
    return executeData.TotalTransactionAmount.value;
  }, [executeData, amount]);

  const handleEditAmount = useCallback(() => {
    context.setIsEditMode(true);
    let targetScreen = PrivateRoutes.TELECOM.LOCAL.PACKAGES;
    if (isQuickNet) {
      targetScreen = PrivateRoutes.TELECOM.LOCAL.QUICK_NET_PACKAGES;
    } else if (isSawaPackages) {
      targetScreen = PrivateRoutes.TELECOM.LOCAL.SAWA_PACKAGES;
    }

    navigation.navigate(targetScreen, {
      provider,
      screenNameSuffix,
    });
  }, [navigation, provider, isQuickNet, isSawaPackages, setIsEditMode]);

  const handleEditPackage = useCallback(() => {
    let targetScreen = PrivateRoutes.TELECOM.LOCAL.PACKAGES;
    if (isQuickNet) {
      targetScreen = PrivateRoutes.TELECOM.LOCAL.QUICK_NET_PACKAGES;
    } else if (isSawaPackages) {
      targetScreen = PrivateRoutes.TELECOM.LOCAL.SAWA_PACKAGES;
    }

    navigation.navigate(targetScreen, {
      provider,
      screenNameSuffix,
    });
  }, [navigation, provider, isQuickNet, isSawaPackages, setIsEditMode]);

  const handleOpenContacts = useCallback(
    (contact?: any) => {
      contactListSheetRef.current?.open();
    },
    [context, contactListSheetRef]
  );

  const onSelectContact = useCallback(
    (contact?: any) => {
      context.setMobileNumber(contact.mobile);
      context.setRechargerName(
        contact.fullName ||
          languageUtil.GetVariableTranslation(contact.name) ||
          null
      );
      contactListSheetRef.current?.close();
    },
    [context, contactListSheetRef]
  );
  const handleEditPhone = useCallback(() => {
    // Set edit mode before navigating
    setIsEditMode(true);

    (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.NUMBER, {
      provider,
      amount,
      screenNameSuffix,
    });
  }, [navigation, provider, amount, setIsEditMode]);

  const amountDetails: IKeyValViewProps[] = useMemo(() => {
    if (isQuickNet || isSawaPackages) {
      return [
        {
          id: '2',
          title: { key: 'neoC&P.MobilyConf.Label2' },
          amount: product?.priceWithVat?.toString(),
          currency: 'SAR',
        },
      ];
    }

    return [
      {
        id: '1',
        title: { key: 'neoC&P.MobilyConf.Label1' },
        amount: product?.priceWithoutVat?.toString(),
        currency: 'SAR',
        button: {
          id: 'edit-amount-1',
          type: 'icon_action',
          iconName: 'OutlinedEditPen',
          onPress: handleEditAmount,
        },
      },
      {
        id: '2',
        title: { key: 'neoC&P.MobilyConf.Label2' },
        amount: product?.priceWithVat?.toString(),
        currency: 'SAR',
      },
    ];
  }, [
    amount,
    totalWithVat,
    handleEditAmount,
    product,
    isQuickNet,
    isSawaPackages,
  ]);

  const contactDetails: ICellViewProps[] = useMemo(() => {
    if (!rechargerName || !mobileNumber) return [];
    return [
      {
        id: '1',
        avatar: {
          text: rechargerName,
        },
        title: rechargerName,
        subtitle: mobileNumber,

        button: isEditMode
          ? undefined
          : {
              id: 'edit-contact-1',
              type: 'icon_action',
              iconName: 'OutlinedEditPen',
              onPress: handleOpenContacts,
            },
      },
    ];
  }, [rechargerName, mobileNumber, handleOpenContacts]);

  const providerDetails: IKeyValViewProps[] = useMemo(() => {
    if (!provider) return [];
    const details: IKeyValViewProps[] = [
      {
        id: '1',
        title: { key: 'neoC&P.MobilyConf.Label3' },
        subtitle: provider.providerNameEn || provider.providerNameAr || '',
      },
    ];
    if (!rechargerName && mobileNumber) {
      details.push({
        id: '2',
        title: { key: 'neoC&P.MobilyConf.Label4' },
        subtitle: isEditMode ? mobileNumber : '',
        button: isEditMode
          ? undefined
          : {
              id: 'edit-phone-1',
              type: 'tertiary_default',
              label: mobileNumber,
              appearance: 'button_medium',
              iconName: 'OutlinedEditPen',
              onPress: handleEditPhone,
            },
      });
    }

    if (isQuickNet) {
      details.push({
        id: 'package-type',
        title: { key: 'neoC&P.QNetConf.Label5' },
        subtitle: !isEditMode
          ? undefined
          : isArabic
          ? product?.productNameAr
          : product?.productNameEn,
        button: isEditMode
          ? undefined
          : {
              label: isArabic ? product?.productNameAr : product?.productNameEn,
              id: 'edit-package-1',
              type: 'tertiary_default',
              appearance: 'button_medium',
              iconName: 'OutlinedEditPen',
              onPress: handleEditPackage,
            },
      });
      details.push({
        id: 'duration',
        title: { key: 'neoC&P.QNetConxwf.Label6' },
        subtitle: isArabic ? product?.validityAr : product?.validityEn,
      });
    } else if (isSawaPackages) {
      // Sawa Packages details (similar to Quick Net for now based on old implementation logic, but labels might differ if needed)
      // For now, following Quick Net style for package details display in confirmation as it fits the "package" nature.
      details.push({
        id: 'package-type',
        title: { key: 'neoC&P.QNetConf.Label5' }, // Assuming reused label or need specific one? Using same structure.
        subtitle: !isEditMode
          ? undefined
          : isArabic
          ? product?.productNameAr
          : product?.productNameEn,
        button: isEditMode
          ? undefined
          : {
              label: isArabic ? product?.productNameAr : product?.productNameEn,
              id: 'edit-package-1',
              type: 'tertiary_default',
              iconName: 'OutlinedEditPen',
              appearance: 'button_medium',
              onPress: handleEditPackage,
            },
      });
      details.push({
        id: 'validity',
        title: { key: 'neoC&P.Validity.Label' },
        subtitle: isArabic ? product?.validityAr : product?.validityEn,
      });
    }

    // Only show phone number if entered manually (no rechargerName)

    return details;
  }, [
    provider,
    rechargerName,
    mobileNumber,
    handleEditPhone,
    isQuickNet,
    isSawaPackages,
    product,
    isArabic,
  ]);

  const handleConfirm = useCallback(async () => {
    setIsSubmitting(true);
    try {
      if (parseFloat(availableBalance) < parseFloat(totalWithVat.toString())) {
        setIsSubmitting(false);
        insufficientBalanceModalRef.current?.open();
        return;
      }

      (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.OTP, {
        screenNameSuffix,
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsSubmitting(false);
    }
  }, [
    provider,
    amount,
    mobileNumber,
    rechargerName,
    executeData,
    product,
    totalWithVat,
    availableBalance,
    navigation,
    dispatch,
  ]);

  return {
    isSubmitting,
    isError,
    insufficientBalanceModalRef,
    amountDetails,
    contactDetails,
    providerDetails,
    handleOpenContacts,
    handleEditPhone,
    handleConfirm,
    showContactCard: !!rechargerName,
    provider,
    product,
    onSelectContact,
  };
};

export default useController;
