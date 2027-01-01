import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useLayoutEffect} from 'react';

import {useSelector} from 'react-redux';
import {ModalRoutes} from '../../routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import {useSurveyGetToBeAnswered} from './hooks/useSurveyGetToBeAnswered';
import {SurveyTemplate} from '../../api/survey.types';
import {useSurveyGetStatus} from './hooks/useSurveyGetStatus';
import {getLoginStatus} from 'urpay/redux/redux.selectors';

export const SurveyCheck = (props) => {
  const loginStatus = useSelector(getLoginStatus);

  const {getToBeAnswered, data} = useSurveyGetToBeAnswered();
  const {getStatus} = useSurveyGetStatus();

  const navigation = useNavigation();

  const checkTemplate = async () => {
    if (data?.templateId && SurveyTemplate?.[data?.templateId]) {
      const status = await getStatus({
        templateId: data.templateId,
        recordId: data.recordId,
      });

      if (status?.surveyStatus && status?.templateEnabled) {
        navigation.navigate(ModalRoutes.SURVEYS.SURVEY, {
          templateId: data.templateId,
          recordId: data.recordId,
        });
      }
    }
  };

  useLayoutEffect(() => {
    if (loginStatus == 'user-logged-in') {
      getToBeAnswered();
    }
  }, [loginStatus]);

  useLayoutEffect(() => {
    checkTemplate();
  }, [data]);

  return null;
};
