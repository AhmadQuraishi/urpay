// @flow

import getTestId from 'urpay/utils/getTestId';
import React, { forwardRef, useCallback, useImperativeHandle } from 'react';
import { Util } from 'urpay/utils/index';
import useController from './controller';
import Hivedashboard from 'src/v2/features/hive';

const SurveyModal = forwardRef((props: { onDismiss: (response?: any) => void }, ref) => {
  const { userID, isSurveyVisible, loadData, canShow, show, hide } = useController();

  useImperativeHandle(ref, () => ({
    loadData,
    canShow,
    show,
  }));

  const handleDismiss = useCallback(
    (response?: any) => {
      hide();
      const rating = response?.filter?.((el: any) => el?.NumberResponse)?.[0]
        ?.NumberResponse;
      if (rating && Number(rating) >= 9) {
        setTimeout(() => {
          Util.Functions.RatingPopup();
        }, 500);
      }
      props.onDismiss(response);
    },
    [props.onDismiss, hide],
  );

  return (
    <Hivedashboard
      {...getTestId('Hivedashboard.6e9f6ce9-57a0-4c18-a7a6-1e553e08591e')}
      showSurvey={isSurveyVisible}
      onCloseSurvey={handleDismiss}
      userId={userID}
    />
  );
});

export default SurveyModal;
