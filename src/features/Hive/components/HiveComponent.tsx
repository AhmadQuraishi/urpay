import React, {useCallback, useEffect, useRef, useState} from 'react';
import getTestId from 'urpay/utils/getTestId';
import Hivedashboard from '../index';
import {SurveySuccessModal} from './SurveySuccessModal';
import {Util} from 'urpay/utils';
import i18n from 'src/i18next/i18n';
import {checkIsUserHasNPSSurvey} from '../utils';
import {getUserConsumerId} from 'urpay/redux/redux.selectors/userDetails.selector';
import {useSelector} from 'react-redux';

const HiveComponent = ({
  interactionID,
  dispositionCodes = [],
  setHiveTrigger,
  hiveTrigger,
  text,
}) => {
  const npsSurveyAlertRef = useRef(null);
  const [isSurveyVisible, setIsSurveyVisible] = useState(false);
  const userID = useSelector(getUserConsumerId);
  const isHiveEnabled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.HIVE_SURVEY
  )?.entitled;

  const getSurvey = useCallback(async () => {
    try {
      const hasNPSSurvey = await checkIsUserHasNPSSurvey(
        userID,
        i18n?.language,
        [...dispositionCodes],
        interactionID
      );

      if (hasNPSSurvey) {
        setIsSurveyVisible(true);
      } else {
        npsSurveyAlertRef.current?.open?.();
      }
    } catch (error) {
      console.error('Hive survey check failed:', error);
      setIsSurveyVisible(false);
    }
  }, [interactionID, dispositionCodes, userID]);

  useEffect(() => {
    if (hiveTrigger && isHiveEnabled) {
      getSurvey();
    }
  }, [hiveTrigger, isHiveEnabled, getSurvey]);

  const closeSurvey = useCallback(() => {
    setIsSurveyVisible(false);
    setHiveTrigger(false);
  }, [setHiveTrigger]);

  return (
    <>
      <Hivedashboard
        {...getTestId('Hivedashboard.c8f0f901-187b-468a-a39d-20e8cb925edcx9')}
        showSurvey={isSurveyVisible}
        onCloseSurvey={closeSurvey}
        interactionID={interactionID}
        userID={userID}
      />

      <SurveySuccessModal
        ref={npsSurveyAlertRef}
        closeSurvey={closeSurvey}
        text={text}
      />
    </>
  );
};

export default React.memo(HiveComponent);
