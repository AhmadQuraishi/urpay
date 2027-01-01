import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { useNavigation, useRoute } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { IFormBuilderRef } from 'src/v2/components/organisms/formBuilder';
import type { CardDisputeReasonType } from 'src/v2/features/cards/api/cards.types';

type DisputeTransactionParams = {
  transactionReferenceId: string;
  tLogID: string;
  vpan: string;
  amountNotEdited: string | number;
  currency: string;
  currencyCode: string;
  accountNumber: string;
  transactionRequestType: string;
  cardDetails?: any;
  refresh?: () => void;
};

type DisputeReasonOption = {
  label: string;
  value: CardDisputeReasonType;
};

const useController = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const route = useRoute();
  const formRef = useRef<IFormBuilderRef>(null);

  const params = route.params as DisputeTransactionParams;

  const {
    transactionReferenceId,
    tLogID,
    vpan,
    amountNotEdited,
    currency,
    currencyCode,
    accountNumber,
    refresh,
  } = params || {};

  const [isLoading, setIsLoading] = useState(true);
  const [options, setOptions] = useState<DisputeReasonOption[]>([]);
  const [checkBox1, setCheckBox1] = useState(false);
  const [checkBox2, setCheckBox2] = useState(false);

  const fetchDisputeReasons = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await API.API_Calls.Cards.getCardDisputeReasons({
        transactionRequestId: transactionReferenceId,
      });
      if (response.withError) {
        throw response;
      }
      const reasons =
        response.body?.cardDisputeReasons?.[0]?.disputeReasons?.map(
          (item: CardDisputeReasonType) => ({
            label: item.reasonDescription,
            value: JSON.stringify(item),
          })
        ) || [];
      setOptions(reasons);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      navigation.goBack();
    } finally {
      setIsLoading(false);
    }
  }, [transactionReferenceId, dispatch, navigation]);

  useEffect(() => {
    fetchDisputeReasons();
  }, [fetchDisputeReasons]);

  const formConfig = useMemo(
    () => ({
      id: 'dispute-transaction-form',
      sections: [
        {
          name: 'disputeDetails',
          title: { key: 'Dispute.Details.Title' },
          order: 1,
          fields: [
            {
              name: 'reasonForDispute',
              type: 'select' as const,
              label: { key: 'Dispute.Details.Label1' },
              placeholder: { key: 'Dispute.Details.Label1' },
              options: options,
              validation: [
                {
                  type: 'required' as const,
                  message: { key: 'Disputre.ErrorHint1' },
                },
              ],
            },
            {
              name: 'disputeDescription',
              type: 'textarea' as const,
              label: { key: 'Dispute.Details.Label2' },
              placeholder: { key: 'Dispute.Details.Label2' },
              numberOfLines: 10,
              minHeight: 120,
              maxLength: 60,
              validation: [
                {
                  type: 'required' as const,
                  message: { key: 'Disputre.ErrorHint2' },
                },
              ],
            },
          ],
        },
      ],
    }),
    [options]
  );

  const onSubmit = useCallback(
    async (values: Record<string, any>) => {
      try {
        const reason = JSON.parse(values.reasonForDispute);
        const response = await API.API_Calls.Cards.cardClaimManage({
          TlogId: Number(tLogID),
          OperationMode: 'create',
          CardIdentifier: {
            Vpan: vpan,
          },
          NewClaimStatus: 0,
          ClaimAmount: {
            Amount: Number(amountNotEdited),
            Currency: {
              AlphaCode: currency,
              CurrCode: currencyCode,
            },
          },
          ClaimReason: reason?.reasonCode,
          AccountIdentifier: {
            AccountNumber: accountNumber,
            InstitutionCode: '0001',
          },
          UserMemo: {
            Memo: values.disputeDescription || '',
            ExternalReference: 'string',
            UserName: 'username',
          },
          Channel: 'WLT',
          AmountFlag: 'F',
          ClaimType: reason?.claimType,
          CreditCustomer: true,
        });

        if (response.withError === true) {
          if (response.errorCode === 'E200905') {
            dispatch(SetToast(t('cards.messages.48'), 'danger'));
          } else {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          }
        } else {
          refresh?.();
          navigation.navigate(PrivateRoutes.DASHBOARD.DISPUTE_SUCCESS_SCREEN, {
            claimId: response?.body?.ClaimId,
          });
        }
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      }
    },
    [
      tLogID,
      vpan,
      amountNotEdited,
      currency,
      currencyCode,
      accountNumber,
      refresh,
      navigation,
      dispatch,
      t,
    ]
  );

  const toggleCheckBox1 = useCallback(() => {
    setCheckBox1((prev) => !prev);
  }, []);

  const toggleCheckBox2 = useCallback(() => {
    setCheckBox2((prev) => !prev);
  }, []);

  const isSubmitDisabled = useMemo(
    () => !checkBox1 || !checkBox2,
    [checkBox1, checkBox2]
  );

  const onBtnPress = useCallback(() => {
    formRef.current?.submitForm();
  }, []);

  return {
    formConfig,
    formRef,
    isLoading,
    onSubmit,
    onBtnPress,
    checkBox1,
    checkBox2,
    toggleCheckBox1,
    toggleCheckBox2,
    isSubmitDisabled,
  };
};

export default useController;
