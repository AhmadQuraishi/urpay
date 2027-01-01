import { useNavigation } from '@react-navigation/core';
import React, { useCallback } from 'react';
import useServicesList from 'src/v2/hooks/services/useServiceList';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import languageUtil from 'urpay/utils/languageUtil';
import { Util } from 'urpay/utils/index';

const useController = () => {
  const servicesList = useServicesList({});
  const navigation = useNavigation<any>();
  const isKid = Util.Functions.isKidAccount();

  const [servicesData, setServicesData] = React.useState<any>(
    isKid ? servicesList.servicesListV2 : undefined
  );

  const onSearch = (content: string) => {
    if (content === '') {
      setServicesData(undefined);
      return;
    }
    const filteredServices = languageUtil.SearchItems(
      servicesList.servicesListV2,
      isKid ? '' : content,
      { en: 'name', ar: 'name' },
      [],
      true,
      true
    );

    setServicesData(filteredServices);
  };

  const addNewCard = useCallback(() => {
    navigation.navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD, {
      screen: PrivateRoutes.CARDS.ISSUANCE.OPTIONS,
      params: {
        onRefresh: true,
        setIssueNewCard: false,
      },
    });
  }, []);

  const addNewFamilyMember = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
      screen: PrivateRoutes.FAMILY_ROUTES.ADD_MEMBER,
    });
  }, []);

  const navToHelp = useCallback(() => {
    navigation.navigate(PrivateRoutes.HELP_AND_SUPPORT.HELP_AND_SUPPORT);
  }, []);

  const navToFamilyRequests = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
      screen: PrivateRoutes.FAMILY_ROUTES.FAMILY_REQUESTS_LIST,
    });
  }, []);

  const createNewEsim = useCallback(() => {
    navigation.navigate(PrivateRoutes.ESIM2.ESIM, {
      screen: PrivateRoutes.ESIM2.REGION_SELECTOR,
    });
  }, []);

  const navToTakaful = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.TAKAFUL_ALRAJHI);
  }, []);

  const navToEmkan = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.Emkan, {
      screen: PrivateRoutes.EMKAN.EMKAN_DASHBOARD,
    });
  }, []);

  const navToGameCenter = useCallback(() => {
    navigation.navigate(PrivateRoutes.GAME_CENTER.GAMES_DASHBOARD);
  }, []);

  const navToVCash = useCallback(() => {
    navigation.navigate(PrivateRoutes.V_CASH.ROOT, {
      screen: PrivateRoutes.V_CASH.DASHBOARD,
    });
  }, [navigation]);

  return {
    onSearch,
    createNewEsim,
    addNewFamilyMember,
    addNewCard,
    navToHelp,
    navToFamilyRequests,
    navToTakaful,
    navToEmkan,
    navToGameCenter,
    navToVCash,
    servicesData,
    isKid,
  };
};

export default useController;
