import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {
  getUserIsIdValidated,
  getUserKycStatus,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {
  IMultiStepVerificationProps,
  VerificationScreenNames,
  IVerificationStates,
} from '../../types';
import {useIsFamilyTier} from 'src/v2/hooks/useIsFamilyTier';
import {UpgradeConsumerRulesType} from 'urpay/api';
import AppContext, { JUST_FINISHED_REGISTRATION } from 'urpay/utils/AppContext';

const mainPageIndex = 0;

export const useController = (props: IMultiStepVerificationProps) => {
  const userKycStatus = useSelector(getUserKycStatus);
  const isUserIdValidated = useSelector(getUserIsIdValidated);
  const navigation = useNavigation();
  const {params} = useRoute();
  const [submitting, setSubmitting] = useState(false);

  const [activeStep, setActiveVerificationStep] = useState(
    (params as any)?.index && VerificationScreenNames[(params as any)?.index]
      ? VerificationScreenNames[(params as any)?.index]
      : VerificationScreenNames.MAIN_VERIFICATION
  );
  const nafathBodyRef = useRef();
  const [NafathVerified, setNafathVerified] = useState(isUserIdValidated);
  const [rules, setRules] = useState<UpgradeConsumerRulesType | null>(null);
  const [setPageClicked] = useState(0);
  const [nafathSuccess, setNfathSuccess] = useState(
    (params as any)?.nafathSuccess
  );
  const dispatch = useDispatch();
  const isKidAccount = useIsFamilyTier();

  const KycVerified = useMemo(
    () => userKycStatus === 'validate',
    [userKycStatus]
  );

  useEffect(() => {
    getRules().then();
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, [dispatch]);

  const getRules = useCallback(async () => {
    const response = await Util.SharedProcess.getUpgradeConsumerRules();
    setRules(response);
  }, []);

  const actionButton = useCallback(() => {
    if (KycVerified || NafathVerified) {
      setActiveVerificationStep(VerificationScreenNames.MAIN_VERIFICATION);
    }
  }, [KycVerified, NafathVerified]);

  const verificationStates: IVerificationStates = {
    setPageClicked,
    setActiveVerificationStep,
    activeStep,
    kycVerified: KycVerified,
    nafathVerified: NafathVerified,
    setNafathVerified,
    close: navigation.goBack,
    isVerified: rules,
    submitting: submitting,
    backToMain: mainPageIndex,
    nafathBodyRes: nafathBodyRef.current,
    setNfathSuccess,
    setNafathBodyRes: nafathBodyRef.current,
    nafathSuccess,
    isInRegistration: (params as any)?.isInRegistration || AppContext.get(JUST_FINISHED_REGISTRATION, true) === true,
    isKidDashboard: (params as any)?.isKidDashboard,
    onBack: navigation.goBack,
    actionButton,
    getRules,
    isNafathNeeded: (params as any)?.isNafathNeeded,
    setSubmitting: (submitting: boolean) => {
      setSubmitting(submitting);
    },
  };

  return {
    verificationStates,
    isKidAccount,
  };
};
