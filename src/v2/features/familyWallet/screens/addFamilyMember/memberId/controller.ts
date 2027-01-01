import {useNavigation} from '@react-navigation/core';
import {useCallback, useState} from 'react';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import {t} from 'i18next';
import {useFamilyMember} from '../../../routes/context/familyMemberContext';
import {NEW_ACCOUNT_DETAILS} from '../../../routes/context/familyConstants';
import {CreateFamilyProspectRelationRequestReqType, CreateFamilyProspectRelationRequestResType} from 'src/api/family.types';
import API from 'urpay/api';

const useController = () => {
  const [inputData, setInputData] = useState('');
  const [buttonEnabled, setButtonEnabled] = useState(false);
  const navigation = useNavigation<any>();
  const handleDispatch = useDispatch();
  const {dispatch} = useFamilyMember();

  const validation = useCallback( async (): Promise<void> => {
    try {
      const data: CreateFamilyProspectRelationRequestReqType = {
        familyProspectPOI: {
          poiNumber: inputData,
          poiType: Util.Functions.GetIDType(inputData),
        },
      };

      const response =
        await API.API_Calls.Family.createFamilyProspectRelationRequest(data);
      if ((response as any)?.withError === true) {
        handleDispatch(
          SetToast(API.getErrorMessage((response as any)?.errorCode), 'danger')
        );
      } else {
        const details = (response as unknown as {body: CreateFamilyProspectRelationRequestResType}).body;
        dispatch({
          type: NEW_ACCOUNT_DETAILS,
          payload: {
            id: inputData,
            relationship: details.relationship,
            familyProspectRelationId: details.familyProspectRelationId,
          },
        });

        navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MEMBER_NUMBER);
      }
    } catch (err: any) {
      handleDispatch(SetToast(API.getErrorMessage(err?.errorCode), 'danger'));
    }
  }, [inputData, dispatch, handleDispatch, navigation]);

  const onTextChange = useCallback(
    (value: string) => {
      setInputData(value);
      if (value.length <= 9) {
        setButtonEnabled(false);
        return;
      }
      const result = Util.Functions.ValidateSaudiID(value, false);
      const status = Number(result);
      if (status < 0) {
        handleDispatch(SetToast(t('general.messages.15'), 'danger'));
      } else {
        setButtonEnabled(true);
      }
    },
    [inputData, dispatch, handleDispatch]
  );

  return {
    inputData,
    validation,
    onTextChange,
    buttonEnabled,
  };
};

export default useController;
