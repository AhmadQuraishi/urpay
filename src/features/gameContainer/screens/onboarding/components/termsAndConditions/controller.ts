import {useNavigation} from '@react-navigation/core';
import {useEffect, useState} from 'react';
import {
  ITermsController,
  ITermsProps,
} from 'src/features/gameContainer/interface/terms.interface';
import gameAnalyticsService from 'src/features/gameContainer/utils/analytics';
import {EVENTS_NAME} from 'src/features/gameContainer/utils/constants';
import {PrivateRoutes} from 'src/routes/RoutesList';

const useController = ({setIsTermsAccepted}: ITermsProps): ITermsController => {
  const [termsOption, setTermsOption] = useState(false);
  const [allowFullName, setAllowFullName] = useState(false);
  const navigation = useNavigation();

  const onTermsChecked = () => {
    setTermsOption(!termsOption);
  };

  const onFullNameChecked = () => {
    setAllowFullName(!allowFullName);
  };

  const openLink = () => {
    gameAnalyticsService.logEvent(EVENTS_NAME.TERMS_AND_CONDITIONS);
    navigation.navigate(PrivateRoutes.GAME_ROUTES.TERMS_PAGE);
  };

  useEffect(() => {
    setIsTermsAccepted(termsOption && allowFullName);
  }, [termsOption, allowFullName]);

  return {
    onFullNameChecked,
    onTermsChecked,
    openLink,
    termsOption,
    allowFullName,
  };
};

export default useController;
