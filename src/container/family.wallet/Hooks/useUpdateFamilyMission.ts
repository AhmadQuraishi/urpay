import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {APIResponseType} from 'urpay/types';
import API from '../../../api';
import type {
  CreateFamilyMissionReqType,
  CreateFamilyMissionResType,
  EditFamilyMissionReqType,
  EditFamilyMissionResType,
} from '../../../api/family.types';
import {useTranslation} from 'react-i18next';

type ReturnType = {
  missionLoading: boolean;
  updateFamilyMission: (
    data: EditFamilyMissionReqType
  ) => Promise<EditFamilyMissionResType | null>;
};

export const useUpdateFamilyMission = (): ReturnType => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const updateFamilyMission = async (data: EditFamilyMissionReqType) => {
    setLoading(true);
    try {
      const response = (await API.API_Calls.Family.editFamilyMission(
        data
      )) as EditFamilyMissionResType & APIResponseType;
      console.log(response.withError);
      if (response.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode || ''), 'danger')
        );
        return null;
      }

      const result = response.body as EditFamilyMissionResType;

      if (result && result.responseStatusCode !== 'SUCCESS') {
        dispatch(SetToast(t(result.responseStatusDescription), 'danger'));
        return null;
      }
      return result;
    } catch (e) {
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {missionLoading: loading, updateFamilyMission};
};
