import {useCallback, useMemo, useRef} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'src/api';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {IFormBuilderRef} from 'src/v2/components/organisms/formBuilder';
import {HELP_CENTER_ROUTES} from '../../routes/constants';
import {TICKET_CLASSIFICATION_CODES} from '../../util/constants';

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const formRef = useRef<IFormBuilderRef>(null);

  const formConfig: FormConfig = useMemo(
    () => ({
      id: 'data-management-form',
      sections: [
        {
          name: 'action',
          title: {key: 'Profile&Sett.TellMore.Section'},
          order: 1,
          fields: [
            {
              name: 'code',
              type: 'radio',
              label: {key: 'Profile&Sett.TellMore.Section'},
              options: [
                {
                  label: {key: 'Profile&Sett.TellMore.Option1'},
                  value:
                    TICKET_CLASSIFICATION_CODES.DATA_MANAGEMENT
                      .DATA_ACCESS_REQUEST,
                },
                {
                  label: {key: 'Profile&Sett.TellMore.Option3'},
                  value:
                    TICKET_CLASSIFICATION_CODES.DATA_MANAGEMENT
                      .DATA_DELETION_REQUEST,
                },
              ],
              validation: [
                {
                  type: 'required',
                  message: {key: 'validation.required'},
                },
              ],
            },
          ],
        },
      ],
    }),
    []
  );

  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        const response = await API.API_Calls.HelpCenterAndSupport.createCase({
          classificationCode: values.code,
          caseDescription: '',
          attributes: [],
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          navigation.navigate(HELP_CENTER_ROUTES.success, {
            caseNumber: response?.body?.body?.caseNumber,
          });
        }
      } catch (error: any) {
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      }
    },
    [dispatch, navigation]
  );

  return {
    formConfig,
    handleSubmit,
    formRef,
  };
};

export default useController;
