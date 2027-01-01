import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {HELP_CENTER_ROUTES, REOPRN_REASONS} from '../../constants';
import {useNavigation, useRoute} from '@react-navigation/core';

export const useController = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [selectedReason, setSelectedReason] = useState(null);
  const [loading, setLoading] = useState(false);
  const {params} = useRoute();
  const navigation = useNavigation();

  const reasonOptions = [
    {
      label: t('Help.ReopenDetails.Option1'),
      value: REOPRN_REASONS.ACCOUNT_NOT_ACTIVE,
    },
    {
      label: t('Help.ReopenDetails.Option2'),
      value: REOPRN_REASONS.AMOUNT_NOT_REFUNDED,
    },
    {
      label: t('Help.ReopenDetails.Option3'),
      value: REOPRN_REASONS.AMOUNT_NOT_RECEIVED,
    },
    {
      label: t('Help.ReopenDetails.Option4'),
      value: REOPRN_REASONS.TECHNICAL_ISSUE,
    },
  ];

  const onClose = navigation.goBack;
  const onCancel = navigation.goBack;

  const onSelectReason = (item) => setSelectedReason(item);

  const onReopen = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.reopenTicket({
        caseNumber: params?.ticketNumber,
        description: selectedReason,
      });
      setLoading(false);
      if (response.withError === true) {
        dispatch(
          SetToast(
            API.getErrorMessage(response?.body?.header?.status?.code),
            'danger'
          )
        );
      } else {
        dispatch(SetToast(t('Help.Reopen.SuccessMsg'), 'success'));
        params?.onRefresh?.();
        navigation.navigate(HELP_CENTER_ROUTES.supportTickets);
      }
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      return Promise.reject(e);
    }
  };

  return {
    reasonOptions,
    selectedReason,
    onSelectReason,
    onClose,
    onCancel,
    onReopen,
    loading,
  };
};
