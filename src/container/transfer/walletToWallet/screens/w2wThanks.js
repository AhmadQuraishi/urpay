import React, {useContext, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import type {WalletToWalletMultiStepType} from '../WalletToWallet.types';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {Util} from 'urpay/utils';
import {useNavigation} from '@react-navigation/native';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import { PrivateRoutes } from 'src/routes/RoutesList';
import InAppReview from 'react-native-in-app-review';
import { useSelector } from 'react-redux';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';
import { checkIsUserHasNPSSurvey } from 'src/features/Hive/utils';
import getTestId from 'urpay/utils/getTestId';
import Hivedashboard from 'src/features/Hive';
export const W2WThanks = (props) => {
  const {t, i18n} = useTranslation();
  const multiStepContext: WalletToWalletMultiStepType =
    useContext(MultiStepFlowContext);
  const navigation = useNavigation();
  const userID = useSelector(getUserConsumerId);
  const [isSurveyVisible, setIsSurveyVisible] = React.useState(false);
  const isHiveEnabled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.HIVE_SURVEY,
  ).entitled;
  useEffect(() => {
    multiStepContext.mergeState({
      txnTime: new Date(),
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSurvey();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleSurvey = () => {
    if (isHiveEnabled) {
      getSurvey();
    } else {
      requestInAppReview();
    }
  };

  const requestInAppReview = () => {
    if (InAppReview.isAvailable()) {
      InAppReview.RequestInAppReview()
        .then((hasFlowFinishedSuccessfully) => {
          if (hasFlowFinishedSuccessfully) {
            // 'In-App review flow completed successfully';
          }
        })
        .catch((error) => {
          // 'Error during in-app review flow:';
        });
    }
  };

  const getSurvey = React.useCallback(async () => {
      const doesUserHasNPSSurvey = await checkIsUserHasNPSSurvey(
        userID,
        i18n?.language,
        [Util.Constants.HIVE_SURVEY_CODES.HIVE_NPS_W2W_TRANSFER_SURVEY],
      );
      if (doesUserHasNPSSurvey) {
        setIsSurveyVisible(doesUserHasNPSSurvey);
      } else {
        // if user doesn't have survey will display rating 
        requestInAppReview();
      }
    });

    const closeSurvey = (response) => {
      const userRating = response?.filter(el => el?.NumberResponse)?.[0]?.NumberResponse;
      if (userRating && Number(userRating) >= 9) {
        setTimeout(() => {
          requestInAppReview();
        }, 500);
      }
      setIsSurveyVisible(false);
    };

  return (
    <>
      <SuccessScreenV2
        title={t('SuccessMsg.Title')}
        description={t('LocalTransfer.SuccessMsg.Description')}
        amount={multiStepContext.state.amount}
        btn={{
          label: t('General.Done'),
          action: () => navigation.goBack(),
        }}
        secondaryButton={{
          label: t('ShareTransaction.Button'),
          action: () => {
            multiStepContext.openShareSlider();
          },
        }}
        screenName={PrivateRoutes.TRANSFERS.SEND_MONEY_URPAY}
        withBanner
      />
      {isHiveEnabled && (
        <Hivedashboard
          {...getTestId('Hivedashboard.c8f0f901-187b-468a-a39d-20e8cb925edcx9')}
          showSurvey={isSurveyVisible}
          onCloseSurvey={closeSurvey}
          userId={userID}
        />
      )}
      </>
  );
};
