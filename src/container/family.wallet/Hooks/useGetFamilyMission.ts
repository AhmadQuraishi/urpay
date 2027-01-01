import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {APIResponseType} from 'urpay/types';
import API from '../../../api';
import type {
  FamilyMembersMissionsCountResType,
  FamilyMission,
  GetFamilyMissionsResType,
} from '../../../api/family.types';

type ReturnType = {
  getMissionLoading: boolean;
  getFamilyMission: (
    id: string | undefined,
    offset?: number,
    missionStatusCategory?: 'ACTIVE' | 'CLOSED',
    limit?: number
  ) => Promise<void | GetFamilyMissionsResType>;
  missions: GetFamilyMissionsResType;
  totalMissionsCount: number;
  setMissions: React.Dispatch<React.SetStateAction<GetFamilyMissionsResType>>;
  getFamilyMissionsCount: (
    category: FamilyMission['missionTypeCategory'],
    consumerId: string
  ) => Promise<FamilyMembersMissionsCountResType | null>;
  familyMembersMissionsCount: FamilyMembersMissionsCountResType;
};

export const useGetMission = () => {
  const [loading, setLoading] = useState(false);
  const [familyMembersMissionsCount, setFamilyMembersMissionsCount] =
    useState<FamilyMembersMissionsCountResType>({
      maxActiveMissionsCount: 0,
      memberMissionCounts: {},
    });
  const [missions, setMissions] = useState<GetFamilyMissionsResType>({
    familyMissions: [],
    totalMissionsCount: 0,
  });
  const dispatch = useDispatch();

  const getFamilyMission = async (
    id: string,
    offset?: number,
    missionStatusCategory?: 'ACTIVE' | 'CLOSED',
    limit?: number
  ): Promise<void | GetFamilyMissionsResType> => {
    setLoading(true);
    const data = {
      familyMemberConsumerId: id,
      limit: limit || 20,
      offset: offset || 0,
      missionStatusCategory: missionStatusCategory || 'ACTIVE',
    };
    try {
      const response = (await API.API_Calls.Family.getFamilyMissions(
        data
      )) as GetFamilyMissionsResType & APIResponseType;
      if (response.withError === true) {
        return;
      } else {
        if (offset === 0) {
          setMissions(response.body);
        } else {
          setMissions((prev) => ({
            familyMissions: [
              ...prev.familyMissions,
              ...response?.body?.familyMissions,
            ],
            totalMissionsCount: response?.body?.totalMissionsCount,
          }));
        }

        return response.body;
      }
    } catch (e) {
      console.log('rsponse.', e);
      return;
      // dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  const getFamilyMissionsCount = async (
    missionTypeCategory: FamilyMission['missionTypeCategory'],
    consumerId: string
  ) => {
    setLoading(true);

    try {
      const response =
        (await API.API_Calls.Family.getFamilyMembersMissionsCount({
          missionTypeCategory,
        })) as FamilyMembersMissionsCountResType & APIResponseType;
      if (response.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode || ''), 'danger')
        );
        return null;
      }
      const result = response.body as FamilyMembersMissionsCountResType;
      setFamilyMembersMissionsCount(result);
      return result;
    } catch (e) {
      console.log('rsponse.', e);
      return null;
      // dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return {
    getMissionLoading: loading,
    getFamilyMission,
    missions,
    setMissions,
    totalMissionsCount: missions.totalMissionsCount || 0,
    getFamilyMissionsCount,
    familyMembersMissionsCount,
  };
};
