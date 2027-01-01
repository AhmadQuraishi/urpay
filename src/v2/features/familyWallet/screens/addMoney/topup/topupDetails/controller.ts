import {useNavigation} from '@react-navigation/core';
import {useMemo, useState} from 'react';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import languageUtil from 'urpay/utils/languageUtil';
import {useCallback} from 'react';

const useController = () => {
  const navigation = useNavigation<any>();
  const {
    data: {topup},
  } = useFamilyMember();

  const {userName, mobileNumber, amount} = useMemo(() => {
    const userName = languageUtil.translate({
      ar:
        topup?.userDetails?.nameAr.firstName +
        ' ' +
        topup?.userDetails?.nameAr.familyName,
      en:
        topup?.userDetails?.nameEn.firstName +
        ' ' +
        topup?.userDetails?.nameEn.familyName,
    });
    const mobileNumber = topup?.userDetails?.mobileNumber;

    return {
      userName: userName,
      mobileNumber: mobileNumber,
      amount: topup?.topupDetails?.topupAmount,
    };
  }, [topup?.topupDetails]);

  const moveToValidation = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.TOPUP_OTP);
  }, [navigation]);

  return {
    userName,
    mobileNumber,
    amount,
    isLoading: false,
    moveToValidation,
  };
};

export default useController;
