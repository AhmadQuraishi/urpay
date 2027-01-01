import {useCallback, useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useRoute} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();

  const [contracts, setContracts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [confirming, setConfirming] = useState<boolean>(false);

  const applicationId = route?.params?.applicationId;

  const getEmkanContracts = useCallback(async () => {
    try {
      const response =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryContractsInquiry({
          applicationId,
        });
      if (response?.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setContracts(response?.body?.uploadDocumentsList || []);
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
    }
  }, [applicationId, dispatch]);

  const getOfferDetails = useCallback(async () => {
    try {
      const response =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryOfferDetails({
          applicationId,
        });
      if (response?.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      setOfferDetails(response?.body?.application);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      navigation.goBack();
    }
  }, [applicationId, dispatch, navigation]);

  const [offerDetails, setOfferDetails] = useState<any>(undefined);

  const signContracts = useCallback(async () => {
    try {
      setConfirming(true);
      const response =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalarySignContracts({
          applicationId,
          action: 'SIGN_CONTRACTS',
        });
      if (response?.withError) {
        throw response;
      }
      navigation.navigate(PrivateRoutes.ADVANCE_SALARY.SUCCESS, {
        amount: offerDetails?.offer?.depositedAmount || 0,
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
    } finally {
      setConfirming(false);
    }
  }, [applicationId, navigation, offerDetails, dispatch]);

  useEffect(() => {
    const run = async () => {
      setIsLoading(true);
      await Promise.allSettled([getEmkanContracts(), getOfferDetails()]);
      setIsLoading(false);
    };
    run();
  }, [getEmkanContracts, getOfferDetails]);

  const openDoc = useCallback(
    (item: any) => {
      if (!item?.baseData) {
        return;
      }
      navigation.navigate(PrivateRoutes.ADVANCE_SALARY.VIEW_CONTRACT, {item});
    },
    [navigation]
  );

  return {
    contracts,
    isLoading,
    confirming,
    signContracts,
    openDoc,
  };
};

export default useController;
