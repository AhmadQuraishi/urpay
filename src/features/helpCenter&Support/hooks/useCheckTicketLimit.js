import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {HELP_CENTER_ROUTES, TICKET_STATUS_CATEGORIES} from '../constants';
import {SetToast} from 'urpay/redux/redux.actions';
import {useCallback, useState} from 'react';
import {getNextRoute} from '../utils';

export const useCheckTicketLimit = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [loading, setLoading] = useState(false);

  const checkTicketLimit = async () => {
    try {
      const maxOpenedTicketLimit = Util.RemoteConfig.getMaxOpenedTicket();
      const response = await API.API_Calls.HelpCenterAndSupport.getTicketList({
        statusCategory: TICKET_STATUS_CATEGORIES.OPENED,
        offset: 0,
        limit: maxOpenedTicketLimit,
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      return response?.body?.count < maxOpenedTicketLimit;
    } catch (err) {
      // Allow creation only for specific error code
      return err?.errorCode === 'E219030';
    }
  };

  const goToCreateTicket = useCallback(async ({category}) => {
    setLoading(true);
    const canCreate = await checkTicketLimit();

    if (canCreate === true) {
      const nextRoute = await getNextRoute(category);
      console.log('🚀 ~ useCheckTicketLimit ~ nextRoute:', nextRoute);
      setLoading(false);
      navigation.navigate(nextRoute.screen, nextRoute.params);
    } else if (canCreate === false) {
      setLoading(false);
      dispatch(SetToast(t('Help.OpenLimiit.ErrorMsg'), 'danger'));
    }
  }, []);

  const gotSelectedCategory = useCallback(async () => {
    setLoading(false);
    const canCreate = await checkTicketLimit();
    if (canCreate === true) {
      navigation.navigate(HELP_CENTER_ROUTES.CATEGORY_SELECTION);
    } else {
      dispatch(SetToast(t('Help.OpenLimiit.ErrorMsg'), 'danger'));
    }
    setLoading(false);
  }, []);

  return {loading, goToCreateTicket, gotSelectedCategory};
};
