import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {APIResponseType} from 'urpay/types';
import API from '../../../api';
import type {
  CreateFamilyMissionReqType,
  CreateFamilyMissionResType,
} from '../../../api/family.types';
import {useTranslation} from 'react-i18next';

type ReturnType = {
  missionLoading: boolean;
  createFamilyMission: (
    data: CreateFamilyMissionReqType
  ) => Promise<CreateFamilyMissionResType | null>;
};

export const useCreateFamilyMission = (): ReturnType => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const createFamilyMission = async (data: CreateFamilyMissionReqType) => {
    setLoading(true);
    try {
      const response = (await API.API_Calls.Family.createFamilyMission(
        data
      )) as CreateFamilyMissionResType & APIResponseType;
      if (response.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode || ''), 'danger')
        );
        return null;
      }

      const result = response.body as CreateFamilyMissionResType;

      if (
        result &&
        result.familyMissions.length === 1 &&
        result.familyMissions[0].responseStatusCode !== 'SUCCESS'
      ) {
        const isInactive = [
          'CHILD_DEFAULT_WALLET_IS_NOT_ACTIVE',
          'CHILD_PARTY_IS_NOT_ACTIVE',
        ].includes(result.familyMissions[0].responseStatusCode);
        dispatch(
          SetToast(
            t(
              isInactive
                ? 'FW.MissionCreate.ErrorMsg2'
                : 'FW.MissionCreate.ErrorMsg'
            ),
            'danger'
          )
        );
        return null;
      }
      return result;
    } catch (e) {
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    missionLoading: loading,
    createFamilyMission,
  };
};
