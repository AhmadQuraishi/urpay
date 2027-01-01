import {useNavigation} from '@react-navigation/core';
import {useCallback, useMemo, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {Util} from 'src/util';
import {INELIGIBILITY_BY_ERROR_CODE} from 'src/v2/features/advanceSalary/utils/constants';
import type {EligibleModalRef} from 'src/v2/features/advanceSalary/components/eligibleModal';

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const eligibleModalRef = useRef<EligibleModalRef>(null);
  const [ineligibleErrorCode, setIneligibleErrorCode] = useState<string>();
  const [loading, setLoading] = useState(false);

  const termsUrl = useMemo(() => {
    const termsAndConditionsUri = Util.RemoteConfig.getAdvanceSalaryUrls();
    const pdfUrl = encodeURIComponent(termsAndConditionsUri);
    const viewerUrl = `https://docs.google.com/gview?embedded=true&url=${pdfUrl}`;
    return Util.Functions.IsIOS() ? termsAndConditionsUri : viewerUrl;
  }, []);

  const checkEligible = useCallback(async () => {
    try {
      setLoading(true);
      const response =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryEligibilityCheck();

      if (response?.withError) {
        throw response;
      }
      setLoading(false);
      navigation.navigate(PrivateRoutes.ADVANCE_SALARY.INFORMATION);
    } catch (error: any) {
      setLoading(false);
      const code = error?.errorCode;

      if (!INELIGIBILITY_BY_ERROR_CODE[code]) {
        dispatch(SetToast(API.getErrorMessage(code), 'danger'));
        return;
      }

      setIneligibleErrorCode(code);
      eligibleModalRef.current?.open();
    }
  }, [dispatch, navigation]);

  const onNextPress = useCallback(() => {
    checkEligible();
  }, [checkEligible]);

  return {
    loading,
    termsUrl,
    eligibleModalRef,
    ineligibleErrorCode,
    onNextPress,
  };
};

export default useController;
