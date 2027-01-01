import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import getTestId from 'urpay/utils/getTestId';
import { Util } from 'urpay/utils/index';
import i18n from 'src/i18next/i18n';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';
import { SetToast } from 'urpay/redux/redux.actions/setToast';
import Hivedashboard from '../index';
import { checkIsUserHasNPSSurvey } from '../utils';
import { SurveySuccessModal } from './SurveySuccessModal';

interface IHiveComponentProps {
  hiveTrigger: boolean;
  setHiveTrigger: (value: boolean) => void;
  dispositionCodes?: string[];
  interactionID?: string;
  text?: {title: string; description: string};
}

const HiveComponent = ({
  hiveTrigger,
  setHiveTrigger,
  dispositionCodes = [],
  interactionID,
  text,
}: IHiveComponentProps) => {
  const dispatch = useDispatch();
  const surveySuccessRef = useRef<any>(null);
  const [isSurveyVisible, setIsSurveyVisible] = useState(false);
  const userID = useSelector(getUserConsumerId);
  const isHiveEnabled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.HIVE_SURVEY
  )?.entitled;

  const getSurvey = useCallback(async () => {
    try {
      const hasSurvey = await checkIsUserHasNPSSurvey(
        userID,
        i18n?.language,
        [...dispositionCodes],
        interactionID
      );
      if (hasSurvey) {
        setIsSurveyVisible(true);
      } else {
        surveySuccessRef.current?.open?.();
        setHiveTrigger(false);
      }
    } catch (error) {
      console.error('Hive survey check failed:', error);
      dispatch(SetToast({key: 'errorCodes.somethingWrong'}, 'danger'));
      setIsSurveyVisible(false);
      setHiveTrigger(false);
    }
  }, [userID, dispositionCodes, interactionID, setHiveTrigger, dispatch]);

  useEffect(() => {
    if (hiveTrigger && isHiveEnabled) {
      getSurvey();
    }
  }, [hiveTrigger, isHiveEnabled, getSurvey]);

  const closeSurvey = useCallback(
    (response?: any) => {
      setIsSurveyVisible(false);
      setHiveTrigger(false);
      const rating = response?.filter?.((el: any) => el?.NumberResponse)?.[0]
        ?.NumberResponse;
      if (rating && Number(rating) >= 9) {
        setTimeout(() => Util.Functions.RatingPopup(), 500);
      }
    },
    [setHiveTrigger]
  );

  return (
    <>
      <Hivedashboard
        {...getTestId('Hivedashboard.c8f0f901-187b-468a-a39d-20e8cb925edc')}
        showSurvey={isSurveyVisible}
        onCloseSurvey={closeSurvey}
        interactionID={interactionID}
        userId={userID}
      />
      <SurveySuccessModal ref={surveySuccessRef} text={text} />
    </>
  );
};

export default React.memo(HiveComponent);
