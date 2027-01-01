import { useCallback, useMemo, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import { PrivateRoutes } from '../../../../../routes/RoutesList';
import type {
  AccountTypeResource,
  GetDrahimPortfoliosResType,
  GetDrahimUserDetailsResType,
} from '../../../api/drahim.types';
import type { ListViewRequest, ListViewResponse } from '../../../../../components/organisms/screenListView';
import { getPortfolioWeightItems, PortfolioWeightItem, RISK_LEVEL_CONFIG } from '../../../utils/helper';

export { RISK_LEVEL_CONFIG };

// Same source data as portfolioDetails' holdings list — just deduped by
// assetClassId, since a category tag should only appear once per portfolio.
export const getPortfolioCategoryTags = (portfolio: AccountTypeResource): PortfolioWeightItem[] => {
  const items = getPortfolioWeightItems(portfolio);

  const byAssetClass = new Map<string, PortfolioWeightItem>();
  items.forEach((item) => {
    if (item.assetClassId && !byAssetClass.has(item.assetClassId)) {
      byAssetClass.set(item.assetClassId, item);
    }
  });

  return Array.from(byAssetClass.values());
};

const useSelectPortfolioController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();

  const [userDetails, setUserDetails] = useState<GetDrahimUserDetailsResType | null>(null);
  const [portfoliosCatalog, setPortfoliosCatalog] = useState<GetDrahimPortfoliosResType | null>(null);
  const [bestMatchPortfolioId, setBestMatchPortfolioId] = useState<string | undefined>(undefined);
  const [retryVersion, setRetryVersion] = useState(0);

  const onRetry = useCallback(() => setRetryVersion((v) => v + 1), []);

  const emptyViewProps = useMemo(
    () => ({
      iconName: 'Warning2',
      titleKey: { key: 'neopMusaned.Technical.Title' },
      subTitleKey: { key: 'IntTransfer.TransferOptions.ErrorMessage' },
      cta: { label: { key: 'TryAgain.Button' }, onPress: onRetry },
    }),
    [onRetry]
  );


  const onSelectPortfolio = useCallback(
    (portfolio: AccountTypeResource) => {
      navigation.navigate(PrivateRoutes.DRAHIM.PORTFOLIO_DETAILS, { portfolio, bestMatchPortfolioId });
    },
    [navigation, bestMatchPortfolioId]
  );

  const getPortfolios = useCallback(async (): Promise<AccountTypeResource[]> => {
    try {
      const routeAccounts: { accountType: AccountTypeResource }[] | undefined = route.params?.accounts;
      const routeBestMatchPortfolioId: string | undefined = route.params?.bestMatchPortfolioId;
      if (routeAccounts?.length && routeBestMatchPortfolioId) {
        setBestMatchPortfolioId(routeBestMatchPortfolioId);
        return routeAccounts.map((account) => account.accountType);
      }

      let catalog: GetDrahimPortfoliosResType | null = null;

      const [portfoliosResult, userDetailsResult] = await Promise.allSettled([
        API.API_Calls.Drahim.getPortfolios(),
        API.API_Calls.Drahim.getUserDetails(),
      ]);

      if (portfoliosResult.status === 'fulfilled') {
        if (!portfoliosResult.value.withError) {
          catalog = portfoliosResult.value.body;
          setPortfoliosCatalog(catalog);
        } else {
          dispatch(SetToast(API.getErrorMessage(), 'danger'));
        }
      } else {
        dispatch(SetToast(API.getErrorMessage(portfoliosResult.reason?.errorCode, portfoliosResult.reason), 'danger'));
      }

      if (userDetailsResult.status === 'fulfilled') {
        if (!userDetailsResult.value.withError) {
          setUserDetails(userDetailsResult.value.body);
          setBestMatchPortfolioId(userDetailsResult.value.body?.drahimNLUser?.bestMatchPortfolioId);
        } else {
          dispatch(SetToast(API.getErrorMessage(), 'danger'));
        }
      } else {
        dispatch(SetToast(API.getErrorMessage(userDetailsResult.reason?.errorCode, userDetailsResult.reason), 'danger'));
      }

      return catalog?.portfolios ?? [];
    } catch (error: any) {
      dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
      return [];
    }
  }, [route.params, dispatch]);

  const fetchPortfolios = useCallback(
    async (_request: ListViewRequest): Promise<ListViewResponse<AccountTypeResource>> => ({
      data: await getPortfolios(),
      pagination: null,
    }),
    [getPortfolios]
  );

  return {
    onSelectPortfolio,
    fetchPortfolios,
    userDetails,
    portfoliosCatalog,
    bestMatchPortfolioId,
    retryVersion,
    emptyViewProps,
  };
};

export default useSelectPortfolioController;
