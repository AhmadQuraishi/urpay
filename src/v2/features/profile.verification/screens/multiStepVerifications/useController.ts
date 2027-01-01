import {useRoute} from '@react-navigation/core';
import React, {useEffect, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {useMultiStepFlow} from 'src/v2/components/templates/screens/screenWithMultiSteps/useMultiStepFlow';
import {
  IVerificationStates,
  VerificationScreenNames,
} from 'src/v2/features/verification';
import {VerificationContext} from 'src/v2/features/verification/context';
import {useIsFamilyTier} from 'src/v2/hooks/useIsFamilyTier';
import {
  getUserIsIdValidated,
  getUserKycStatus,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';

type UseControllerReturn = {
  isKidAccount: boolean;
  states: any;
  setPageClicked: React.Dispatch<React.SetStateAction<number>>;
};

const useController = (): UseControllerReturn => {
  const tierDetails = useSelector(getUserTierDetails);
  const userKycStatus = useSelector(getUserKycStatus);
  const isUserIdValidated = useSelector(getUserIsIdValidated);
  const isKidAccount = useIsFamilyTier();
  const {params} = useRoute<any>();
  const multistepcontext = useMultiStepFlow<
    VerificationScreenNames,
    IVerificationStates
  >(VerificationContext);
  const [KycVerified] = useState(userKycStatus === 'validate');
  const nafathBodyRef = useRef<any | null>(null);
  const [NafathVerified, setNafathVerified] = useState(isUserIdValidated);
  const [rules, setRules] = useState<any | null>(null);
  const [pageClicked, setPageClicked] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [nafathSuccess, setNfathSuccess] = useState(params?.nafathSuccess);

  const mainPageIndex = VerificationScreenNames.MAIN_VERIFICATION;

  const getRules = async () => {
    await Util.SharedProcess.getUpgradeConsumerRules().then((response) => {
      setRules(response);
    });
  };

  const actionButton = async () => {
    if (KycVerified) {
      multistepcontext?.goToScreen(VerificationScreenNames.MAIN_VERIFICATION);
    }
    if (NafathVerified) {
      multistepcontext?.goToScreen(VerificationScreenNames.MAIN_VERIFICATION);
    }
  };

  useEffect(() => {
    getRules().then();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const states = {
    kycVerified: KycVerified,
    nafathVerified: NafathVerified,
    setNafathVerified: setNafathVerified,
    isVerified: rules,
    submitting: submitting,
    backToMain: mainPageIndex,
    nafathBodyRes: nafathBodyRef.current,
    setNfathSuccess: setNfathSuccess,
    setNafathBodyRes: nafathBodyRef.current,
    nafathSuccess: nafathSuccess,
    isInRegistration: params?.isInRegistration,
    isKidDashboard: params?.isKidDashboard,
    actionButton: actionButton,
    getRules: getRules,
    isNafathNeeded: params?.isNafathNeeded,
    setSubmitting,
  };

  return {
    isKidAccount,
    states,
    setPageClicked,
  };
};

export default useController;
