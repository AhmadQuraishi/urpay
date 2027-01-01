import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/core';
import { useDispatch } from 'react-redux';
import { RouteProp } from '@react-navigation/core';
import * as Yup from 'yup';
import { Util } from 'urpay/utils';
import { useTranslation } from 'react-i18next';

import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import {beneficiaryService} from 'src/v2/features/transfers/business';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import AppContext from 'urpay/utils/AppContext';
import { LOCAL_BENEFICIARY_CHANGE_EVENT } from 'src/v2/features/transfers/constants';

type Params = {
  beneficiaryId: string;
  beneficiaryDetails: any;
};

export default function useController() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<Record<string, Params>, string>>();
  const { beneficiaryId, beneficiaryDetails } = route.params || ({} as Params);

  const regexConfigs = Util.RemoteConfig.getRegexConfig();

    const fullNameRegex = regexConfigs?.localTransfer?.fullName ;
   const [loading, setLoading] = useState(false);
  const [banksList, setBanksList] = useState<
    Array<{ label: string; value: string; IBANprefix?: string }>
  >([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const response = await API.API_Calls.General.getBanksList();
        if (!mounted) {
          return;
        }
        if (response?.withError) {
          return;
        }
        const list = (response?.body || []).map((x: any) => ({
          label: x?.nameEn || x?.nameAr || '',
          value: String(x?.id ?? ''),
          IBANprefix: x?.IBANprefix,
        }));
        setBanksList(list);
      } catch (e) { }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const initialValues = useMemo(() => {
    if (!beneficiaryDetails) {
      return {
        fullName: '',
        iban: '',
        nickname: '',
        bankName: '',
      };
    }

    let fullName = '';
    if (beneficiaryDetails.fullName) {
      fullName = beneficiaryDetails.fullName;
    } else if (beneficiaryDetails.firstName && beneficiaryDetails.lastName) {
      fullName = `${beneficiaryDetails.firstName} ${beneficiaryDetails.lastName}`;
    } else if (beneficiaryDetails.accountHolderName) {
      fullName = beneficiaryDetails.accountHolderName;
    }

    return {
      fullName: fullName,
      iban: beneficiaryDetails.iban || '',
      nickname: beneficiaryDetails.nickName || '',
      bankName: beneficiaryDetails.bankName || '',
    };
  }, [beneficiaryDetails]);

  const validationSchema = useMemo(() => {
    return Yup.object().shape({
      fullName: Yup.string()
        .trim()
        .matches(
          fullNameRegex,
          t('errorCodes.E470031', 'Enter a valid full name')
        )
        .required(t('validation.required')),
      iban: Yup.string()
        .transform((v) => (v ? v.replace(/\s+/g, '').toUpperCase() : v))
        .required(t('validation.required'))
        .test(
          'is-valid-iban',
          t('errorCodes.E470057', 'Enter a valid IBAN'),
          (val) => !!val && Util.Functions.VerifyLocalIBAN(val)
        ),
      nickname: Yup.string().trim().required(t('validation.required')),
      bankName: Yup.string().trim().required(t('validation.required')),
    });
  }, [t]);

  const detectBankFromIban = useCallback(
    (iban: string): string => {
      const clean = (iban || '').replace(/\s+/g, '').toUpperCase();
      if (clean.length > 6 && clean.startsWith('SA')) {
        const prefix = clean.substring(4, 6);
        const bank = banksList.find((b) => b.IBANprefix === prefix);
        return bank?.label || '';
      }
      return '';
    },
    [banksList]
  );

  const handleSave = useCallback(
    async (values: any) => {
      if (!beneficiaryId) {
        dispatch(SetToast(t('IntTransfer.TransferOptions.Hint2'), 'danger'));
        return;
      }

      setLoading(true);
      try {
        const payload = {
         beneficiary:{ beneficiaryId: beneficiaryId,
          accountHolderName: values.fullName,
          nickName: values.nickname,
          relationship: '003',
          firstName: values.fullName.split(' ')[0] || '',
          lastName: values.fullName.split(' ').slice(1).join(' ') || '',
          fatherName: '',
          grandFatherName: ''},
          moneyTransferOperators: {},
        };

        const response =
          await beneficiaryService.editBeneficiaryDetails(payload as any);


        if (response?.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        dispatch(SetToast(t('beneficiaries.messages.36'), 'success'));
        AppContext.put(LOCAL_BENEFICIARY_CHANGE_EVENT, payload,false,true);
        (navigation as any).navigate(PrivateRoutes.BENEFICIARIES.ALL);
      } catch (e: any) {
        dispatch(
          SetToast(API.getErrorMessage(e?.errorCode, e),
            'danger'
          )
        );
      } finally {
        setLoading(false);
      }
    },
    [beneficiaryId, dispatch, navigation]
  );

  return {
    initialValues,
    validationSchema,
    detectBankFromIban,
    banksList,
    handleSave,
    loading,
  };
}
