import { useCallback, useMemo, useRef, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import languageUtil from 'urpay/utils/languageUtil';
import { BottomSheetRef } from '../../../../../components/organisms/bottomSheet';
import { PrivateRoutes } from '../../../../../routes/RoutesList';
import { getPortfolioWeightItems, safeJsonParse } from '../../../utils/helper';

const useDetailController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const sheetRef = useRef<BottomSheetRef>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Central mapping from the raw route-param portfolio into everything this
  // screen displays, so the pieces aren't derived ad hoc in different places.
  const mapPortfolioToDetails = useCallback(() => {
    const portfolio = route.params?.portfolio;
    const notableCompanyLogos = safeJsonParse<string[]>(portfolio?.notableCompanies, []);
    return {
      portfolioId: portfolio?.id,
      headerLabel: languageUtil.translate({ en: portfolio?.name?.en, ar: portfolio?.name?.ar }),
      subTitleLabel: languageUtil.translate({ en: portfolio?.description?.en, ar: portfolio?.description?.ar }),
      stats: [
        { id: 'AVG', label: {key:"neopWallet&Vas.PortfInfo.Label1"}, value: `${portfolio?.averageAnnualReturn}%`, iconName: 'Investment' },
        {
          id: 'MAX_HISTORICAL',
          label: {key:"neopWallet&Vas.PortfInfo.Label3"},
          value: `${portfolio?.maximumHistoricalReturn}%`,
          iconName: 'Investment',
        },
        { id: 'MAX_DRAWDOWN', label: {key:"neopWallet&Vas.PortfInfo.Label2"}, value: `${portfolio?.maximumDrawdown}%`, iconName: 'MaxDrawdown' },
      ],
      notableCompanyLogos,
      notableCompaniesCount: notableCompanyLogos.length,
    };
  }, [route.params?.portfolio]);

  const details = useMemo(() => mapPortfolioToDetails(), [mapPortfolioToDetails]);
  const holdings = useMemo(() => getPortfolioWeightItems(route.params?.portfolio), [route.params?.portfolio]);

  const bestMatchPortfolioId: string | undefined = route.params?.bestMatchPortfolioId;
  const isRecommended = !bestMatchPortfolioId || details.portfolioId === bestMatchPortfolioId;

  const onDiscard = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  const onConfirmSelect = useCallback(async () => {
    sheetRef.current?.close();
    setIsLoading(true);

    try {
      const response = await API.API_Calls.Drahim.createAccount({
        portfolioId: details.portfolioId,
        consentForHigherRiskInvestment: !isRecommended,
      });

      setIsLoading(false);

      if (response?.withError) {
        dispatch(SetToast(API.getErrorMessage(response?.errorCode), 'danger'));
        return;
      }

      navigation.navigate(PrivateRoutes.DRAHIM.PORTFOLIO_SUCCESS);
    } catch (error: any) {
      setIsLoading(false);
      dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
    }
  }, [navigation, dispatch, details.portfolioId, isRecommended]);

  const onSelect = useCallback(() => {
    if (isLoading) {
      return;
    }
    if (isRecommended) {
      onConfirmSelect();
    } else {
      sheetRef.current?.open();
    }
  }, [isLoading, isRecommended, onConfirmSelect]);

  return {
    ...details,
    holdings,
    sheetRef,
    isLoading,
    onSelect,
    onDiscard,
    onConfirmSelect,
  };
};

export default useDetailController;
