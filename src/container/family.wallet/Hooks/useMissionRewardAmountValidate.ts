import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {FamilyMission} from '../../../api/family.types';
import {useCallback} from 'react';

export const useMissionRewardAmountValidate = (limit: number) => {
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const validateAmount = useCallback(
    (
      originalAmount: string,
      missionType: FamilyMission['missionType'],
      showErrorMessage = true
    ) => {
      if (Number(originalAmount) > limit) {
        if (showErrorMessage) {
          dispatch(
            SetToast(
              t(
                missionType.toUpperCase() === 'SAVING'
                  ? 'FW.SavingMiss.ErrorMsg2'
                  : 'FW.MissionErrAmou.ErrorMsg',
                {limit}
              ),
              'danger'
            )
          );
        }
        return false;
      }
      return true;
    },
    [limit, dispatch, t]
  );

  return {validateAmount};
};
