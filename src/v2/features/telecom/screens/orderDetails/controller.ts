import { useMemo, useCallback, useState, useEffect, useRef } from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { useTranslation } from 'react-i18next';
import type { TransactionItemType } from 'src/features/telecom/api/hoi.types';
import type {
  ReorderTransactionType,
  ReorderDetailsResType,
  SawaProviderType,
  SawaProductType,
} from 'src/features/telecom/api/sawaRecharge.types';
import { Util } from 'src/util';
import TelecomUtils from '../../util/utils';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useTheme } from 'src/Theme/useTheme';
import { IKeyValViewProps } from 'src/v2/components/molecules/KeyValCellView';
import { useLocalRechargeContext } from '../../features/localRecharge/context';
import { useInternationalRechargeContext } from '../../features/internationalRecharge/context';
import { INTERNATIONAL_SUFFIX, PROVIDERS, PROVIDERS_META } from '../../util/constants';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { getUserConsumerName } from 'src/redux/redux.selectors';

const useController = () => {
  const [transactionDetails, setTransactionDetails] =
    useState<ReorderDetailsResType | null>(null);
  const [loading, setLoading] = useState(false);
  const [isImageSharing, setIsImageSharing] = useState(false);

  const { AppStylesV2 } = useTheme();
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const context = useLocalRechargeContext();
  const intlContext = useInternationalRechargeContext();
  const shareSheetRef = useRef<BottomSheetRef>(null);
  const consumerName = useSelector(getUserConsumerName);

  const routeParams = route.params as {
    transaction?: TransactionItemType | ReorderTransactionType;
    transactionDetails?: ReorderDetailsResType;
    isHoi?: boolean;
  };

  const transaction = routeParams?.transaction;
  const isHoi = routeParams?.isHoi;

  // Check if transaction is TransactionItemType or ReorderTransactionType
  const isTransactionItemType = (txn: any): txn is TransactionItemType => {
    return (
      txn && typeof txn.amount === 'number' && txn.productCode !== undefined
    );
  };

  // Fetch transaction details if needed
  useEffect(() => {
    const fetchDetails = async () => {
      if (!transaction || isHoi || routeParams.transactionDetails) {
        if (routeParams.transactionDetails) {
          setTransactionDetails(routeParams.transactionDetails);
        }
        return;
      }

      if (isTransactionItemType(transaction)) {
        setLoading(true);
        try {
          const details = await TelecomUtils.GetTransactionDetails({
            productCode: transaction.productCode,
            transactionRequestType: transaction.transactionRequestType,
            value: transaction.amount,
          });

          if (!details?.withError) {
            setTransactionDetails(details);
          }
        } catch (e) {
          // Error handling
        } finally {
          setLoading(false);
        }
      }
    };

    fetchDetails();
  }, [transaction, isHoi, routeParams.transactionDetails]);

  // Extract data from transaction (handles both types)
  const transactionData = useMemo(() => {
    if (!transaction) return null;

    if (isTransactionItemType(transaction)) {
      return {
        amount: transaction.amount,
        currency: transaction.currency || 'SAR',
        providerName: transaction.providerName,
        beneficiaryMobile: transaction.beneficiaryMobile,
        productName: transaction.productName,
        transactionDate: transaction.transactionDate,
        transactionRequestType: transaction.transactionRequestType,
        providerLogo: transaction.providerLogo,
        providerCode: transaction.providerCode,
        productCode: transaction.productCode,
        productValid: transaction.productValid,
        countryCode: transaction.countryCode,
        referenceNumber:
          (transaction as any)?.transactionReferenceNumber ||
          (transaction as any)?.parentTransactionReferenceNumber ||
          (transaction as any)?.referenceNumber,
      };
    } else {
      // ReorderTransactionType
      const reorderTxn = transaction as ReorderTransactionType;
      return {
        amount: reorderTxn.amount?.value || 0,
        currency: reorderTxn.amount?.currency || 'SAR',
        providerName:
          reorderTxn.counterpartPartyNameEn ||
          reorderTxn.counterpartPartyNameAr ||
          '',
        beneficiaryMobile:
          reorderTxn.targetBenificiaryMobileNumber ||
          reorderTxn.counterpartMobileNumber ||
          '',
        productName: '', // Will get from transactionDetails
        transactionDate: reorderTxn.transactionDateAndTime || '',
        transactionRequestType: reorderTxn.transactionRequestType,
        providerLogo: reorderTxn.counterpartPartyImage || '',
        providerCode: '',
        productCode: '',
        productValid: true,
        countryCode: '',
        referenceNumber:
          (reorderTxn as any)?.transactionReferenceNumber ||
          (reorderTxn as any)?.parentTransactionReferenceNumber ||
          (reorderTxn as any)?.referenceNumber,
      };
    }
  }, [transaction]);

  const getNameAndIcon = useCallback(() => {
    if (!transactionData) {
      return {
        iconName: 'phoneOutlined#revamp',
        backgroundColor: AppStylesV2.background_positive,
        size: 'large' as const,
        text: '',
      };
    }

    const mapping = {
      [Util.Constants.TRANSACTION_REQUEST_TYPES.SAWA_RECHARGE]: PROVIDERS.STC,
      [Util.Constants.TRANSACTION_REQUEST_TYPES.ZAIN_RECHARGE]: PROVIDERS.ZAIN,
      [Util.Constants.TRANSACTION_REQUEST_TYPES.MOBILY_RECHARGE]:
        PROVIDERS.MOBILY,
    };
    const providerId = mapping[transactionData.transactionRequestType];
    const providerMeta = providerId ? PROVIDERS_META[providerId] : null;

    if (providerMeta) {
      return {
        iconName: providerMeta.icon.name,
        backgroundColor: providerMeta.icon.bgColor,
        size: 'large' as const,
        fill: AppStylesV2.light,
        text: providerMeta.name,
      };
    }

    const providerName = transactionData.providerName;
    console.log('TransactionDetails ----->', transactionData);
    // For HOI transactions, use provider logo if available
    if (transactionData.providerLogo) {
      return {
        iconName: transactionData.providerLogo,
        backgroundColor: AppStylesV2.background_accent,
        size: 'large' as const,
        text: providerName || '',
      };
    }

    // Default fallback
    return {
      iconName: 'phoneOutlined#revamp',
      backgroundColor: AppStylesV2.background_positive,
      size: 'large' as const,
      fill: AppStylesV2.light,
      text: providerName || '',
    };
  }, [transactionData, AppStylesV2]);

  const shareDetails = useMemo(() => {
    if (!transactionData) return null;

    const providerName =
      transactionData.providerName ||
      transactionDetails?.provider?.providerNameEn ||
      transactionDetails?.provider?.providerNameAr ||
      '-';

    const productName =
      transactionData.productName ||
      transactionDetails?.product?.productNameEn ||
      transactionDetails?.product?.productNameAr ||
      '';

    const providerMapping: any = {
      [Util.Constants.TRANSACTION_REQUEST_TYPES.SAWA_RECHARGE]: PROVIDERS.STC,
      [Util.Constants.TRANSACTION_REQUEST_TYPES.ZAIN_RECHARGE]: PROVIDERS.ZAIN,
      [Util.Constants.TRANSACTION_REQUEST_TYPES.MOBILY_RECHARGE]:
        PROVIDERS.MOBILY,
    };

    const providerId = providerMapping[transactionData.transactionRequestType];
    const providerMeta = providerId ? PROVIDERS_META[providerId] : null;

    const duration =
      transactionDetails?.product?.validityEn ||
      transactionDetails?.product?.validityAr ||
      '';

    const purchaseDate = transactionData.transactionDate
      ? Util.Functions.DateTimeFormat(
          transactionData.transactionDate,
          false,
          false,
          i18n.language as 'en' | 'ar',
          true
        )
      : '';

    const amountValue = transactionData.amount ?? 0;
    const purchaseAmount = Util.Functions.MoneyFormat(amountValue);

    return {
      title: productName || t('neoC&P.TelecomS.Title1'),
      plan: productName || '',
      amount: amountValue?.toString() || '0',
      currency: transactionData.currency || 'SAR',
      providerName,
      mobile: transactionData.beneficiaryMobile || '',
      duration,
      purchaseAmount,
      purchaseDate,
      avatar: providerMeta
        ? {
            iconName: providerMeta.icon.name,
            backgroundColor: providerMeta.icon.bgColor,
            fill: AppStylesV2.light,
          }
        : undefined,
    };
  }, [transactionData, transactionDetails, AppStylesV2, i18n.language, t]);

  const keyValCells: IKeyValViewProps[] = useMemo(() => {
    if (!transactionData) return [];

    // Get provider name from transactionDetails if available
    const providerName =
      transactionData.providerName ||
      transactionDetails?.provider?.providerNameEn ||
      transactionDetails?.provider?.providerNameAr ||
      '-';

    // Get product name from transactionDetails if available
    const productName =
      transactionData.productName ||
      transactionDetails?.product?.productNameEn ||
      transactionDetails?.product?.productNameAr ||
      '';

    return [
      {
        id: 'provider',
        title: { key: 'neoC&P.BillDDP.Label2' },
        subtitle: providerName,
      },
      {
        id: 'mobile',
        title: { key: 'neoC&P.BillDDP.Label3' },
        subtitle: transactionData.beneficiaryMobile || '-',
      },
      {
        id: 'date',
        title: { key: 'neoC&P.BillDDP.Label4' },
        subtitle: transactionData.transactionDate
          ? Util.Functions.DateTimeFormat(
              transactionData.transactionDate,
              false,
              false,
              i18n.language as 'en' | 'ar',
              true
            )
          : '-',
      },
    ];
  }, [transactionData, transactionDetails, i18n.language]);

  const handleReorder = useCallback(async () => {
    if (!transactionData) return;

    if (
      isTransactionItemType(transaction as any) &&
      !transactionData.productValid
    ) {
      dispatch(SetToast(t('Telecom.Reorder.ErrorMsg'), 'danger'));
      return;
    }

    const isHoiTransaction =
      transactionData.transactionRequestType ===
      Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_HOI;

    if (isHoiTransaction) {
      // Set context values for international reorder
      intlContext.setCountry({
        label: '',
        value: transactionData.countryCode,
        mobileMinLength: 0,
        mobileMaxLength: 15,
        prefix: '',
        countryCode: transactionData.countryCode,
      });
      intlContext.setMobileNumber(transactionData.beneficiaryMobile);
      intlContext.setProvider({
        providerName: transactionData.providerName,
        providerCode: transactionData.providerCode,
        providerLogos: [{ x: transactionData.providerLogo || '' }],
        countryCode: transactionData.countryCode,
      });
      intlContext.setProduct({
        productName: transactionData.productName,
        productValue: transactionData.amount,
        productCode: transactionData.productCode,
        productDescription: '',
        productType: '',
        productValidity: 0,
        receiveValue: 0, // Will be fetched in confirmation
        receiveCurrency: '',
        benefits: [],
      });
      intlContext.setIsReorder(true);

      // Navigate to V2 confirmation screen
      (navigation as any).navigate(PrivateRoutes.TELECOM.INTL_V2.CONFIRMATION, { screenNameSuffix: INTERNATIONAL_SUFFIX });

      return;
    }

    const details =
      transactionDetails ||
      (isTransactionItemType(transaction as any)
        ? await TelecomUtils.GetTransactionDetails({
            productCode: transactionData.productCode,
            transactionRequestType: transactionData.transactionRequestType,
            value: transactionData.amount,
          })
        : null);

    if (!details || details?.withError) {
      return;
    }

    // Map provider from transactionDetails to SawaProviderType
    const provider: SawaProviderType | null = details.provider
      ? {
          id: Number(details.provider.id),
          providerNameEn: details.provider.providerNameEn,
          providerNameAr: details.provider.providerNameAr,
          companyLogoUrl: details.provider.companyLogoUrl || '',
          companyType: details.provider.companyType || '',
          isActive: details.provider.isActive,
        }
      : null;

    // Map product from transactionDetails to SawaProductType
    const product: SawaProductType | null = details.product
      ? {
          id: details.product.id,
          type: details.product.type,
          productNameEn: details.product.productNameEn,
          productNameAr: details.product.productNameAr,
          barcode: details.product.barcode,
          priceWithoutVat: details.product.priceWithoutVat,
          priceWithVat: details.product.priceWithVat,
          providerId: details.product.providerId,
          providerNameEn: details.product.providerNameEn,
          catalogId: details.product.catalogId,
          catalogNameEn: details.product.catalogNameEn,
          catalogNameAr: details.product.catalogNameAr,
          productCode: details.product.productCode,
          transactionRequestType: details.product.transactionRequestType,
          isActive: details.product.isActive,
          validityEn: details.product.validityEn,
          validityAr: details.product.validityAr,
          descriptionAr: '',
          descriptionEn: '',
        }
      : null;

    // Prepare executeData
    const amountObj = {
      value: transactionData.amount,
      currency: transactionData.currency,
    };
    const executeData = { TotalTransactionAmount: amountObj };

    // Set context values
    if (provider) {
      context.setProvider(provider);
    }
    if (product) {
      context.setProduct(product);
    }
    context.setIsEditMode(true);
    context.setMobileNumber(transactionData.beneficiaryMobile);
    context.setRechargerName(null);
    context.setExecuteData(executeData);

    // Navigate without params - confirmation screen will read from context
    (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.CONFIRMATION);
  }, [
    transactionData,
    transactionDetails,
    transaction,
    navigation,
    dispatch,
    t,
    context,
  ]);

  // Get product name for display
  const productName = useMemo(() => {
    if (!transactionData) return '';
    return (
      transactionData.productName ||
      transactionDetails?.product?.productNameEn ||
      transactionDetails?.product?.productNameAr ||
      ''
    );
  }, [transactionData, transactionDetails]);

  const handleShare = useCallback(() => {
    shareSheetRef.current?.open();
  }, []);

  const handleShareText = useCallback(() => {
    if (!transactionData) return;
    const message =
      Util.Functions.ShareTransaction({
        type: transactionData.transactionRequestType,
        name: consumerName,
        amount: transactionData.amount,
        date: transactionData.transactionDate,
        reference: transactionData.referenceNumber,
      }) ||
      `${productName} - ${transactionData.amount || ''} ${
        transactionData.currency || ''
      }`;

    Util.Functions.Share(message);
    shareSheetRef.current?.close();
  }, [transactionData, consumerName, productName]);

  const handleShareImage = useCallback(() => {
    if (!transactionData || !shareDetails) return;
    shareSheetRef.current?.close();
    setIsImageSharing(true);
  }, [navigation, transactionData, shareDetails]);

  return {
    isImageSharing,
    setIsImageSharing,
    shareDetails,
    transaction: transactionData,
    productName,
    avatar: getNameAndIcon(),
    keyValCells,
    handleReorder,
    loading,
    shareSheetRef,
    handleShare,
    handleShareText,
    handleShareImage,
  };
};

export default useController;
