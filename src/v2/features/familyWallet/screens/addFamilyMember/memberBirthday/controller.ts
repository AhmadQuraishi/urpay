import {useNavigation} from '@react-navigation/core';
import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import {useFamilyMember} from '../../../routes/context/familyMemberContext';
import {CreateFamilyProspectRequestReqType} from 'src/api/family.types';
import API from 'urpay/api';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import { dateServerFormat } from 'urpay/utils/dateUtil';

const useController = () => {
  const [submitting, setSubmitting] = useState(false);
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {data: contextData} = useFamilyMember();

  const childIdNumber = contextData?.newAccount?.id ?? '';
  const childMobile = contextData?.newAccount?.number ?? '';
  const familyProspectRelationId =
    contextData?.newAccount?.familyProspectRelationId ?? '';

  const isNational = Util.Functions.GetIDType(childIdNumber) === 'NAT';

  const onSubmit = useCallback(
    async (formValues: any) => {
      try {
        const dateValue: Date | null = formValues?.datePicker;
        if (!dateValue) {
          return;
        }

        const data: CreateFamilyProspectRequestReqType = {
          familyProspectRelationId,
          approvedUnverifiedMobileNumber: '+966' + childMobile.substring(1),
        };

        if (isNational) {
          // National ID → send Hijri date
          data.dateOfBirthHijri = dateServerFormat(dateValue, true);
        } else {
          // Iqama → send Gregorian date
          data.dateOfBirth = dateServerFormat(dateValue, false);
        }

        setSubmitting(true);
        const response =
          await API.API_Calls.Family.createFamilyProspectRequest(data);
        if ((response as any)?.withError === true) {
          dispatch(
            SetToast(
              API.getErrorMessage((response as any)?.errorCode),
              'danger'
            )
          );
          return;
        }
        navigation.navigate(
          PrivateRoutes.FAMILY_ROUTES.ADD_FAMILY_MEMBER_SUCCESS
        );
      } catch (err: any) {
        dispatch(SetToast(API.getErrorMessage(err?.errorCode), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [
      familyProspectRelationId,
      childMobile,
      childIdNumber,
      isNational,
      dispatch,
      navigation,
    ]
  );

  return {
    onSubmit,
    submitting,
    isNational,
  };
};

export default useController;
