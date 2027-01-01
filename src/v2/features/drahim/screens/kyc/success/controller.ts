import { useCallback } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { PrivateRoutes } from '../../../../../routes/RoutesList';
import { useCreationContext } from '../context/creationContext';
import { DRAHIM_USER_STATUS } from '../../../api/constants';

const useSuccessController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { resetCreationFlow } = useCreationContext();

  const isUnderReview =
    route.params?.registrationResult?.drahimUserStatus === DRAHIM_USER_STATUS.UNDER_REVIEW;

  const handleDone = useCallback(() => {
    resetCreationFlow();
    // const registrationResult = route.params?.registrationResult;
    // navigation.navigate(PrivateRoutes.DRAHIM.SELECT_PORTFOLIO, {
    //   accounts: registrationResult?.accounts,
    //   bestMatchPortfolioId: registrationResult?.bestMatchPortfolioId,
    // });
    // TEMP: go straight to DrahimMainProfile instead of DrahimSelectPortfolio.
    navigation.reset({
      index: 0,
      routes: [
        {
          name: isUnderReview ? PrivateRoutes.MAIN_TABS.DASHBOARD_HOME : PrivateRoutes.DRAHIM.MAIN_PROFILE,
        },
      ],
    });
  }, [navigation, resetCreationFlow, isUnderReview]);

  return { handleDone, isUnderReview };
};

export default useSuccessController;
