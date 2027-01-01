import {useCallback, useMemo, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useRoute} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {getUserWallets} from 'src/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';

const useController = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);

  const [loading, setLoading] = useState(false);

  const {beneficiaryName, id, transactionCreateDate, onSuccess} =
    route.params || {};

  // Full name validation using remote config regex
  const validateFullName = useCallback(
    (value: string): string | boolean => {
      const regexConfig = Util.RemoteConfig.getRegexConfig();
      const h2hAmendFullNameRegex = new RegExp(
        regexConfig?.amend?.h2h?.fullName || '.*'
      );
      if (!h2hAmendFullNameRegex.test(value)) {
        return t('general.messages.fullNameValidation');
      }
      return true;
    },
    [t]
  );

  // Form configuration
  const formConfig: FormConfig = useMemo(
    () => ({
      id: 'h2h-amend-form',
      sections: [
        {
          name: 'beneficiaryDetails',
          title: {key: 'IntTransfer.BeneficiaryDetails.Section'},
          order: 1,
          fields: [
            {
              name: 'fullName',
              type: 'text',
              label: {key: 'InTransfer.BenifiConf.Label1'},
              placeholder: {key: 'InTransfer.BenifiConf.Label1'},
              initialValue: beneficiaryName || '',
              validation: [
                {type: 'required'},
                {type: 'pattern', custom: validateFullName},
              ],
            },
          ],
        },
      ],
    }),
    [beneficiaryName, validateFullName]
  );

  // Submit handler
  const onSubmit = useCallback(
    async (formData: any) => {
      try {
        setLoading(true);
        const response = await API.API_Calls.TahweelAlrajhi.amendH2HTransaction(
          {
            sourceWalletNumber: userWallets[0]?.id,
            transactionReferenceNumber: id,
            beneficiaryName: formData.fullName,
            transactionCreateDate: moment(transactionCreateDate)
              .locale('en')
              .format(moment.HTML5_FMT.DATETIME_LOCAL_MS + '+03:00'),
          }
        );

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        dispatch(SetToast(t('IntTransfer.EdTransSucc.SuccessMsg'), 'success'));
        if (onSuccess) {
          onSuccess();
        }
        navigation.goBack();
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch, navigation, id, transactionCreateDate, onSuccess, t, userWallets]
  );

  return {
    formConfig,
    loading,
    onSubmit,
  };
};

export default useController;
