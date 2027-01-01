import { useCallback, useEffect, useState } from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'src/redux/redux.actions';
import { useTheme } from 'src/Theme/useTheme';
import { formatDateLocalized } from 'src/util/dateUtil';
import { getPackageDisplayName, installESim, rechargeESim } from '../../utils';
import ESimAPI, { getNetworksList } from '../../api';
import API from 'src/api';
import { useTranslation } from 'react-i18next';
import { ESimNetworkType } from '../../types';
import { checkIfESIMSupport } from 'src/v2/features/eSim2/utils/functions.ts';

type RouteParams = {
  orderReference?: string;
  item?: any;
};

export const useController = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
  const dispatch = useDispatch();
  const { AppStylesV2 } = useTheme();

  // extract orderReference from params.
  const orderReference =
    route.params?.orderReference || route.params?.item?.orderReference;

  const [loading, setLoading] = useState(true);
  const [orderData, setOrderData] = useState<any>(route.params?.item || null);
  const [consumptionData, setConsumptionData] = useState<any>(null);
  const [isCountriesBottomSheetVisible, setIsCountriesBottomSheetVisible] =
    useState(false);
  const [selectedCountries, setSelectedCountries] = useState<
    Array<{ code: string; name: string }>
  >([]);
  const [isNetworkBottomSheetVisible, setIsNetworkBottomSheetVisible] =
    useState(false);
  const [networkList, setNetworkList] = useState<ESimNetworkType[]>([]);
  const [networkOperatorsCount, setNetworkOperatorsCount] = useState(0);
  const [networkOperatorsCountLoading, setNetworkOperatorsCountLoading] =
    useState(false);

  const [isSupportedEsim, setIsSupportedEsim] = useState(false);
  const [isShareTriggered, setIsShareTriggered] = useState(false);
  const [isHowItWorksVisible, setIsHowItWorksVisible] = useState(false);

  // Fetch raw network data from API (preserving country grouping)
  const getNetworkOperatorsData = useCallback(
    async (packageCode: string, countryCode?: string) => {
      if (!packageCode) return { items: [] as ESimNetworkType[], count: 0 };

      try {
        const response = await getNetworksList({
          packageCode,
          ...(countryCode ? { countryCode } : {}),
        });

        if (!response.withError && response.body?.data?.items) {
          const items: ESimNetworkType[] = response.body.data.items;
          const count = items.reduce(
            (total: number, network) =>
              total + (network.operators?.length || 0),
            0
          );
          return { items, count };
        }
        if (response.withError) {
          throw response;
        }
        return { items: [] as ESimNetworkType[], count: 0 };
      } catch (error: any) {
        const errorMessage = API.getErrorMessage(error.errorCode, error);
        dispatch(SetToast(errorMessage, 'danger'));
        return { items: [] as ESimNetworkType[], count: 0 };
      }
    },
    []
  );

  const fetchNetworkOperatorsCount = useCallback(async () => {
    if (!orderData?.packageCode) return;

    try {
      setNetworkOperatorsCountLoading(true);

      // Only send countryCode for country-specific packages (not global or region)
      const countryCodeParam =
        orderData.packageCategory === 'country'
          ? orderData.countryCode?.[0]
          : undefined;

      const result = await getNetworkOperatorsData(
        orderData.packageCode,
        countryCodeParam
      );

      // Use count if available, otherwise fallback to country count
      setNetworkOperatorsCount(
        result.count > 0 ? result.count : orderData.countryName?.length || 0
      );
    } catch (error) {
      console.error(error);
    } finally {
      setNetworkOperatorsCountLoading(false);
    }
  }, [orderData, getNetworkOperatorsData]);

  const handleOpenNetworkBottomSheet = useCallback(async () => {
    if (!orderData?.packageCode) return;

    // Only send countryCode for country-specific packages (not global or region)
    const countryCodeParam =
      orderData.packageCategory === 'country'
        ? orderData.countryCode?.[0]
        : undefined;

    const { items } = await getNetworkOperatorsData(
      orderData.packageCode,
      countryCodeParam
    );

    setNetworkList(items);
    setIsNetworkBottomSheetVisible(true);
  }, [orderData, getNetworkOperatorsData]);

  const handleCloseNetworkBottomSheet = useCallback(() => {
    setIsNetworkBottomSheetVisible(false);
  }, []);

  // Replicate useESimOrder logic inside fetchData
  const fetchData = useCallback(async () => {
    if (!orderReference) return;

    setLoading(true);
    try {
      const [detailsPromise, consumptionPromise] = await Promise.allSettled([
        ESimAPI.getOrderDetails({ orderReference }),
        ESimAPI.getPackageConsumption({ orderReference }),
      ]);

      const detailsFailed =
        detailsPromise.status === 'rejected' || detailsPromise.value?.withError;
      const consumptionFailed =
        consumptionPromise.status === 'rejected' ||
        consumptionPromise.value?.withError;

      if (detailsFailed || consumptionFailed) {
        const failedResult = detailsFailed
          ? detailsPromise
          : consumptionPromise;
        const errorCode =
          failedResult.status === 'rejected'
            ? failedResult.reason?.errorCode
            : failedResult.value?.errorCode;
        dispatch(SetToast(API.getErrorMessage(errorCode), 'danger'));
        navigation.goBack();
        return;
      }

      if (detailsPromise.status === 'fulfilled') {
        const rawBody = detailsPromise.value.body;
        // Handle wrapped data same as v1 hook: (response.body as any)?.data || response.body
        const data = (rawBody as any)?.data || rawBody;
        // If it's a list (getTransactionsList style), take first. If object (getOrderDetails style), take it.
        setOrderData(Array.isArray(data) ? data[0] : data);
      }

      if (consumptionPromise.status === 'fulfilled') {
        const rawBody = consumptionPromise.value.body;
        const data = (rawBody as any)?.data || rawBody;
        setConsumptionData(data);
      }
    } catch (error: any) {
      console.error(error);
      dispatch(
        SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
      );
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  }, [orderReference, dispatch, navigation]);

  useEffect(() => {
    if (orderReference) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [orderReference, fetchData]);

  useEffect(() => {
    setIsSupportedEsim(checkIfESIMSupport());
  }, []);

  // Fetch network operators count when orderData is loaded
  useEffect(() => {
    if (orderData) {
      fetchNetworkOperatorsCount();
    }
  }, [orderData, fetchNetworkOperatorsCount]);

  // Button handlers
  const handleInstallESim = useCallback(() => {
    if (!orderData?.activationCode) {
      dispatch(SetToast('Activation code not available', 'warning'));
      return;
    }
    installESim(orderData.activationCode, dispatch);
  }, [dispatch, orderData]);

  const handleRecharge = useCallback(() => {
    if (orderData) {
      rechargeESim(navigation, orderData);
    } else {
      dispatch(SetToast('Order data not available', 'warning'));
    }
  }, [dispatch, navigation, orderData]);

  const handleHowItWorks = useCallback(() => {
    setIsHowItWorksVisible(true);
  }, []);

  const handleCloseHowItWorks = useCallback(() => {
    setIsHowItWorksVisible(false);
  }, []);

  const handleShare = useCallback(() => {
    if (!orderData?.qrCode) {
      return;
    }
    setIsShareTriggered(true);
  }, [orderData]);

  const handleOpenCountriesBottomSheet = useCallback(() => {
    if (orderData?.countryCode && orderData?.countryName) {
      const countries = orderData.countryCode.map(
        (code: string, index: number) => ({
          code,
          name: orderData.countryName?.[index] || code,
        })
      );
      setSelectedCountries(countries);
      setIsCountriesBottomSheetVisible(true);
    }
  }, [orderData]);

  const handleCloseCountriesBottomSheet = useCallback(() => {
    setIsCountriesBottomSheetVisible(false);
  }, []);

  // Helper Functions for Data Presentation
  const isExpired = !!(
    consumptionData?.endDate &&
    (consumptionData.planStatus?.toLowerCase() === 'expired' ||
      consumptionData.planStatus?.toLowerCase() === 'inactive')
  );

  const expiryDate = consumptionData?.endDate
    ? formatDateLocalized(consumptionData.endDate, false, true)
    : '';

  const getDataDetails = () => {
    if (!consumptionData) return [];
    return [
      {
        id: 'totalData',
        title: { key: 'neoC&P.eSimDDP.Label2' },
        subtitle: `${consumptionData.dataAllocated || 0} ${
          consumptionData.dataUnit || ''
        }`,
      },
      {
        id: 'remainingData',
        title: { key: 'neoC&P.eSimDDP.Label3' },
        subtitle: `${consumptionData.dataRemaining || 0} ${
          consumptionData.dataUnit || ''
        }`,
      },
      {
        id: 'usedData',
        title: { key: 'neoC&P.eSimDDP.Label4' },
        subtitle: `${consumptionData.dataUsed || 0} ${
          consumptionData.dataUnit || ''
        }`,
      },
    ];
  };

  const getOtherDetails = () => {
    if (!orderData) return [];
    const details: Array<{
      id: string;
      title: { key: string };
      subtitle: any;
      onSubtitleLinkPress?: () => void;
    }> = [];

    // 1. Selected Region / Countries
    const numberOfCountriesText = t('neoC&P.Countries.Hint', {
      value: orderData.countryName?.length || 0,
    });
    if (orderData.packageCategory) {
      details.push({
        id: 'selectedRegion',
        title: { key: 'neoC&P.eSimDDP.Label7' },
        subtitle: `${getPackageDisplayName(
          orderData
        )} • ${numberOfCountriesText}`,
        onSubtitleLinkPress: handleOpenCountriesBottomSheet,
      });
    }

    // 2. Network Coverage
    details.push({
      id: 'networkCoverage',
      title: { key: 'neoC&P.eSimDDP.Label8' },
      subtitle: {
        key: 'neoC&P.ConfPlan.Hint',
        interpolationMap: { value: networkOperatorsCount },
      },
      onSubtitleLinkPress: handleOpenNetworkBottomSheet,
    });

    // 3. Data
    if (consumptionData?.dataAllocated && consumptionData?.dataUnit) {
      details.push({
        id: 'data',
        title: { key: 'neoC&P.eSimDDP.Label9' },
        subtitle: `${consumptionData.dataAllocated} ${consumptionData.dataUnit}`,
      });
    }

    // 4. Package Price
    if (orderData.packagePrice) {
      details.push({
        id: 'packagePrice',
        title: { key: 'neoC&P.eSimDDP.Label12' },
        subtitle: `${orderData.packagePrice} ${'SAR'}`,
      });
    }

    // 5. Order Date
    if (orderData.dateCreated) {
      details.push({
        id: 'orderDate',
        title: { key: 'neoC&P.eSimDDP.Label10' },
        subtitle: formatDateLocalized(orderData.dateCreated, false, true),
      });
    }

    // 6. ICCID
    if (orderData.iccid) {
      details.push({
        id: 'iccid',
        title: { key: 'neoC&P.eSimDDP.Label11' },
        subtitle: orderData.iccid,
      });
    }

    return details;
  };

  const handleCopy = useCallback(
    (text: string, label: string) => {
      Clipboard.setString(text);
      dispatch(SetToast(`${label} copied to clipboard`, 'success'));
    },
    [dispatch]
  );

  return {
    loading: loading || networkOperatorsCountLoading,
    isExpired,
    expiryDate,
    dataDetails: getDataDetails(),
    otherDetails: getOtherDetails(),
    orderData,
    consumptionData,
    isSupportedEsim,
    isCountriesBottomSheetVisible,
    selectedCountries,
    handleShare,
    setIsShareTriggered,
    isShareTriggered,
    handleInstallESim,
    handleRecharge,
    handleCopy,
    handleCloseCountriesBottomSheet,
    handleHowItWorks,
    isHowItWorksVisible,
    handleCloseHowItWorks,
    // Ensure consistent return for everything index.tsx expects
    isNetworkBottomSheetVisible,
    networkList,
    handleCloseNetworkBottomSheet,
  };
};
