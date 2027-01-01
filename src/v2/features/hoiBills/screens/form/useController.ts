import {useCallback, useMemo, useRef} from 'react';

import {RouteProp, useNavigation, useRoute} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import * as Yup from 'yup';

import {Util} from 'urpay/utils';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {getUserWallets} from 'src/redux/redux.selectors';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {
  ExecutePayloadType,
  HOIBillsNavigationProp,
  HOIBillsStackParamList,
} from 'src/v2/features/hoiBills/routes/types';
import {
  getDynamicFields,
  getReceiverFields,
} from 'src/v2/features/hoiBills/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const RECEIVER_PREFIX = 'receiver_';
export const TRANSACTION_PREFIX = 'transaction_';

const getFieldRegex = (
  group: Record<string, string> | undefined,
  fieldKey: string
): RegExp | null => {
  // 'defualt' (sic) is the key name used in the remote config
  const pattern = group?.[fieldKey] || group?.defualt || group?.default;
  if (!pattern) {
    return null;
  }
  try {
    return new RegExp(pattern);
  } catch (_) {
    return null;
  }
};

export const useHOIBillsFormController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<HOIBillsNavigationProp>();
  const route =
    useRoute<
      RouteProp<HOIBillsStackParamList, typeof PrivateRoutes.HOI_BILLS.FORM>
    >();
  const modalRef = useRef<BottomSheetRef>(null);
  const userWallets: any[] = useSelector(getUserWallets);
  const walletNumber = userWallets?.[0]?.id;
  const {provider, product} = route.params;

  const transactionFields = useMemo(
    () =>
      getDynamicFields(product.transactionRequiredFieldsJson).map((field) => ({
        ...field,
        key: `${TRANSACTION_PREFIX}${field.key}`,
      })),
    [product.transactionRequiredFieldsJson]
  );

  const receiverFields = useMemo(
    () =>
      getReceiverFields(product.receiverRequiredFieldsJson).map((field) => ({
        ...field,
        key: `${RECEIVER_PREFIX}${field.key}`,
      })),
    [product.receiverRequiredFieldsJson]
  );

  const allFields = useMemo(
    () => [...transactionFields, ...receiverFields],
    [transactionFields, receiverFields]
  );

  const initialValues = useMemo(
    () =>
      allFields.reduce(
        (acc, field) => {
          acc[field.key] = '';
          return acc;
        },
        {} as Record<string, string>
      ),
    [allFields]
  );

  const validationSchema = useMemo(() => {
    const hoiRegex = Util.RemoteConfig.getRegexConfig()?.hoiBills;
    return Yup.object(
        allFields.reduce(
          (acc, field) => {
            const labelStr =
              typeof field.label === 'string'
                ? field.label
                : (field.label as {key: string}).key;
            const isReceiver = field.key.startsWith(RECEIVER_PREFIX);
            const prefix = isReceiver ? RECEIVER_PREFIX : TRANSACTION_PREFIX;
            const regex = getFieldRegex(
              isReceiver
                ? hoiRegex?.receiverRequiredFields
                : hoiRegex?.transactionRequiredFields,
              field.key.slice(prefix.length)
            );
            let schema = Yup.string().trim();
            if (regex) {
              schema = schema.test(
                'hoi-regex',
                `${field.key}_validation`,
                (val) => !val || regex.test(val)
              );
            }
            acc[field.key] = field.required
              ? schema.required(`${labelStr} is required`)
              : schema;
            return acc;
          },
          {} as Record<string, Yup.StringSchema>
        )
    );
  }, [allFields]);

  const onSubmit = useCallback(
    async (formValues: Record<string, string>) => {
      const values: Record<string, string> = {};
      const receiverValues: Record<string, string> = {};
      Object.keys(formValues).forEach((key) => {
        if (key.startsWith(RECEIVER_PREFIX)) {
          receiverValues[key.slice(RECEIVER_PREFIX.length)] = formValues[key];
        } else if (key.startsWith(TRANSACTION_PREFIX)) {
          values[key.slice(TRANSACTION_PREFIX.length)] = formValues[key];
        }
      });

      if (!walletNumber) {
        dispatch(SetToast('No wallet found. Please try again.', 'danger'));
        return;
      }

      try {
        const response =
          await API.API_Calls.HOIBillsV2.hoiUtilityAccountInquiry({
            productId: String(product.id || ''),
            operatorId: String(provider.id || ''),
            walletNumber,
            transactionRequiredFields: values,
            ...(Object.keys(receiverValues).length > 0 && {
              receiverRequiredFields: receiverValues,
            }),
          });

        if (response.withError) {
          throw response;
        }

        const executePayload: ExecutePayloadType = {
          amount: response.body?.localAmountDue,
          fees: response.body?.fees,
          originalAmount: response.body?.originalAmountDue,
          conversionRate: response.body?.conversionRate,
          paymentCurrencyType: product?.paymentCurrencyType || 'ClientCurrency',
          productId: String(product.id || ''),
          transactionRequiredFields: values,
          receiverRequiredFields: receiverValues,
          providerName: provider.name || '',
          walletNumber,
          totalLocalAmountDue: response.body?.totalLocalAmountDue,
        };

        navigation.navigate(PrivateRoutes.HOI_BILLS.CONFIRMATION, {
          ...route.params,
          accountInquiry: response.body,
          transactionRequiredFields: values,
          executePayload,
        });
      } catch (e: any) {
        if (e.errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE) {
          modalRef.current?.open();
        } else {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      }
    },
    [dispatch, navigation, product, provider, route.params, walletNumber]
  );

  return {
    transactionFields,
    receiverFields,
    initialValues,
    validationSchema,
    modalRef,
    onSubmit,
  };
};
