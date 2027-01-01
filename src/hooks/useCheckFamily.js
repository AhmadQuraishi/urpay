// @flow
import * as React from 'react';
import {useContext, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import type {
  FamilyMemberType,
  DependentProspectType,
} from '../api/family.types';
import {ParentDashboardContext} from '../container/parentControlDashboard';

import API from 'urpay/api';
import {SetToast, SetFamilyDetails} from 'urpay/redux/redux.actions';
import {
  getUserConsumerId,
  getUserConsumerName,
  getUserIsIdExpired,
  getUserIsIdValidated,
  getUserKycStatus,
  getUserMobile,
  getUserProfilePicPath,
  getUserShowName,
  getUserStatus,
  getUserWallets,
} from 'urpay/redux/redux.selectors';

type ReturnType = {
  isLoading: boolean,
  isFamily: boolean,
  isProspect: Boolean,
  checkFamily: () => Promise<void>,
  updateFamilyMembers: () => Promise<void>,
  data?: FamilyMemberType[],
  currentKid: FamilyMemberType,
  familyHed: FamilyMemberType,
  dependentProspects?: DependentProspectType[],
};

export const useCheckFamily = (): ReturnType => {
  const dispatch = useDispatch();
  const parentDashboardContext = useContext(ParentDashboardContext);
  const [haveFamily, setHaveFamily] = useState();
  const [data, setData] = useState();
  const [dependentProspects, setDependentProspects] = useState([]);
  const [currentKid, setCurrentKid] = React.useState();
  const [familyHed, setFamilyHed] = React.useState();
  const [isLoading, setLoading] = React.useState(false);

  const userConsumerId = useSelector(getUserConsumerId);
  const isUserIdExpired = useSelector(getUserIsIdExpired);
  const isUserIdValidated = useSelector(getUserIsIdValidated);
  const kycStatus = useSelector(getUserKycStatus);
  const consumerName = useSelector(getUserConsumerName);
  const userWallets = useSelector(getUserWallets);
  const userMobile = useSelector(getUserMobile);
  const userProfilePicPath = useSelector(getUserProfilePicPath);
  const userShowName = useSelector(getUserShowName);
  const userStatus = useSelector(getUserStatus);

  const checkFamily = React.useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Family.familyProfileDetailsInquiry(
        {}
      );
      setDependentProspects(response.dependentProspects || []);
      setLoading(false);
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }

      if (response?.familyMembers === null) {
        dispatch(
          SetFamilyDetails({
            haveFamily: false,
            dependentProspects: response.dependentProspects || [],
          })
        );
        return setHaveFamily(false);
      }
      if (response.withError === true) {
        throw response;
      } else {
        setHaveFamily(true);
        let newArray = response.familyMembers;
        newArray.unshift({
          consumerId: userConsumerId,
          isIdExpired: isUserIdExpired,
          isIdValidated: isUserIdValidated,
          isKYCValid: kycStatus,
          profilePicture: userProfilePicPath,
          showName: userShowName,
          status: userStatus,
          mobileNumber: userMobile,
          wallets: userWallets,
          nameAr: {fullName: consumerName.ar},
          nameEn: {fullName: consumerName.en},
        });

        const members = newArray.filter(
          (member) => userConsumerId !== member?.consumerId
        );
        dispatch(
          SetFamilyDetails({
            familyMembers: members,
            haveFamily: true,
            dependentProspects: response.dependentProspects || [],
          })
        );
        setFamilyHed(newArray[0]);
        parentDashboardContext.members = members;
        setData(members);

        if (parentDashboardContext.member !== null) {
          const newPerson = newArray.find(
            (element: FamilyMemberType) =>
              element.consumerId === parentDashboardContext.member?.consumerId
          );
          parentDashboardContext.member = {...newPerson};
          setCurrentKid(newPerson);
        }
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, []);

  const updateFamilyMembers = async (): Promise<void> => {
    return new Promise(async (resolve, reject) => {
      try {
        setLoading(true);
        const response = await API.API_Calls.Family.familyProfileDetailsInquiry(
          {}
        );

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          reject(response);
          return;
        }
        let newArray = response.familyMembers;
        const members = newArray.filter(
          (member) => userConsumerId !== member?.consumerId
        );
        dispatch(
          SetFamilyDetails({
            familyMembers: members,
            haveFamily: true,
            dependentProspects: response.dependentProspects || [],
          })
        );

        resolve();
      } catch (error) {
        dispatch(
          SetToast(API.getErrorMessage(error.errorCode, error), 'danger')
        );
        reject(error);
      } finally {
        setLoading(false);
      }
    });
  };
  return {
    isLoading,
    isFamily: haveFamily,
    isProspect: !!dependentProspects.length,
    checkFamily,
    updateFamilyMembers,
    data: data,
    currentKid: currentKid,
    familyHed: familyHed,
    dependentProspects,
  };
};
