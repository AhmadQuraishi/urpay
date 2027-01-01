import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {ClearAccountParentVerification} from 'urpay/redux/redux.actions';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
import {useVerificationSteps} from '../../hooks/useVerificationSteps';
import {VerificationScreenNames} from '../../types';

const useController = () => {
  const {
    verificationSteps,
    isNafathNeeded,
    isParentVerificationNeeded,
    multiStepContext,
  } = useVerificationSteps();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const [loading, setLoading] = useState(false);
  const [expandedItem, setExpandedItem] =
    useState<VerificationScreenNames | null>(null);

  const onConfirm = useCallback(() => {
    if (expandedItem !== VerificationScreenNames.NAFATH_VERIFICATION) {
      dispatch(ClearAccountParentVerification());
    }
    if (expandedItem === VerificationScreenNames.REGISTRATION_THROUGH_PARENT) {
      navigation.navigate(
        PublicRoutes.AUTHENTICATION.REGISTRATION_THROUGH_PARENT,
      );
      return;
    }

    multiStepContext?.goToScreen(expandedItem as never);
  }, [dispatch, expandedItem, multiStepContext, navigation]);

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      await multiStepContext?.states.getRules();
      setLoading(false);
    })();
  }, [multiStepContext?.states.getRules]);

  useEffect(() => {
    if (verificationSteps.length === 1) {
      setExpandedItem(verificationSteps[0].Page);
    } else {
      setExpandedItem(null);
    }
  }, [verificationSteps]);

  const {title, message} = useMemo(() => {
    if (isNafathNeeded) {
      if (isParentVerificationNeeded) {
        return {
          title: 'LoginReg.Verify.Title',
          message: 'LoginReg.Verify.Description1',
        };
      }
      return {
        title: 'LoginReg.AllSet.Title1',
        message: 'LoginReg.AllSet.Des1',
      };
    }
    return {
      title: 'Verification.list.title',
      message: 'Verification.list.subTitle',
    };
  }, [isNafathNeeded, isParentVerificationNeeded]);

  return {
    loading,
    expandedItem,
    setExpandedItem,
    verificationSteps,
    isNafathNeeded,
    isParentVerificationNeeded,
    title,
    message,
    onConfirm,
  };
};

export default useController;
