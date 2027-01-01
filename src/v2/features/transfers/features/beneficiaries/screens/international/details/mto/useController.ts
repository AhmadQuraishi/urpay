import {useCallback, useEffect, useMemo, useState} from 'react';
import {RouteProp, useRoute, useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import * as Yup from 'yup';

import API from 'urpay/api';
import {
  mtoFactory,
  transferService,
  beneficiaryService,
} from 'src/v2/features/transfers/business';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {getBankIdFromBeneficiaryDetails} from 'src/container/transfer/international/transfer/utils';
import {
  getAllTransactionRequestTypesForCashback,
  getTransactionRequestTypesForMto,
} from 'src/v2/features/transfers/features/internationalTransfer/utils/cashbackUtils';
import type {IMTOAdapter} from 'src/v2/features/transfers/business/adapters/base/IMTOAdapter';
import type {
  IRequiredFieldsResponse,
} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import {buildValidationSchema} from 'src/v2/features/transfers/components/beneficiaryFormFields/utils/buildValidationSchema';
import {buildBeneficiaryPayload} from 'src/v2/features/transfers/business/utils/buildPayloadFromBeneficiaryFields';
import AppContext from 'urpay/utils/AppContext';
import {INTERNATIONAL_BENEFICIARY_CHANGE_EVENT} from 'src/v2/features/transfers/constants';
import {BeneficiaryScreens} from '../../../../types';

type Params = {
  mto?: string;
  beneficiaryDetails?: any;
};

export default function useController() {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<Record<string, Params>, string>>();
  const {t} = useTranslation();
  const {mto, beneficiaryDetails: routeBeneficiaryDetails} =
    route.params || ({} as Params);

  const [activeTab, setActiveTab] = useState<'Info' | 'Details'>('Info');
  const [loading, setLoading] = useState(false);
  const [fieldsLoading, setFieldsLoading] = useState(true);
  const [beneficiaryDetails] = useState<any>(routeBeneficiaryDetails || null);
  const [mtoDetails, setMtoDetails] = useState<any>(null);
  const [mtoOffers, setMtoOffers] = useState<string[]>([]);
  const [cashbackResponse, setCashbackResponse] = useState<any>(null);
  const [formData, setFormData] = useState<{
    groupedFields: IRequiredFieldsResponse;
    initialValues: Record<string, any>;
    disabledFieldNames: string[];
  }>({
    groupedFields: {commonFields: [], additionalFields: {}},
    initialValues: {},
    disabledFieldNames: [],
  });

  // Get the MTO adapter from the business layer
  const adapter: IMTOAdapter | null = useMemo(() => {
    if (!mto) {
      return null;
    }
    try {
      return mtoFactory.getAdapter(mto);
    } catch {
      return null;
    }
  }, [mto]);

  const normalizedMto = useMemo(() => {
    return adapter?.getNormalizedId() || mto || '';
  }, [adapter, mto]);

  // Keep the raw (non-flattened) beneficiary data for edit API calls
  const rawBeneficiaryData = beneficiaryDetails || null;

  // Flatten the API response: merge beneficiary + moneyTransferOperators at root level
  const beneficiaryData = useMemo(() => {
    if (!rawBeneficiaryData) {
      return null;
    }
    if (rawBeneficiaryData.beneficiary) {
      return {
        ...rawBeneficiaryData.beneficiary,
        ...(rawBeneficiaryData.moneyTransferOperators || {}),
      };
    }
    return rawBeneficiaryData;
  }, [rawBeneficiaryData]);

  // Fetch MTO info fields via adapter.getBeneficiaryMtoInfoFields
  useEffect(() => {
    const fetchFields = async () => {
      if (!adapter || !beneficiaryData) {
        return;
      }
      setFieldsLoading(true);
      try {
        const params = {
          countryCode: beneficiaryData.countryCode || '',
          currencyCode: beneficiaryData.receiverCurrency || '',
          deliveryOption: beneficiaryData.deliveryOption || '',
        };

        const result = await adapter.getBeneficiaryMtoInfoFields(
          params,
          beneficiaryData,
        );
        setFormData(result);
      } catch (e: any) {
        console.warn('Failed to fetch MTO info fields:', e);
      } finally {
        setFieldsLoading(false);
      }
    };

    fetchFields();
  }, [adapter, beneficiaryData]);

  // Only MTO-specific fields for the form (exclude common fields)
  const mtoFields = useMemo(
    () => formData.groupedFields.additionalFields,
    [formData],
  );

  // Flat array of MTO fields only (for validation schema and submit)
  const mtoFieldsFlat = useMemo(
    () => Object.values(mtoFields).flat(),
    [mtoFields],
  );

  // Initial values filtered to MTO fields only
  const mtoInitialValues = useMemo(() => {
    const values: Record<string, any> = {};
    mtoFieldsFlat.forEach((field) => {
      if (formData.initialValues[field.fieldName] !== undefined) {
        values[field.fieldName] = formData.initialValues[field.fieldName];
      } else {
        values[field.fieldName] = field.defaultValue ?? '';
      }
    });
    return values;
  }, [mtoFieldsFlat, formData.initialValues]);

  // Disabled field names filtered to MTO fields only
  const mtoDisabledFieldNames = useMemo(() => {
    const mtoFieldNameSet = new Set(mtoFieldsFlat.map((f) => f.fieldName));
    return formData.disabledFieldNames.filter((name) =>
      mtoFieldNameSet.has(name),
    );
  }, [mtoFieldsFlat, formData.disabledFieldNames]);

  // Whether any fields are editable
  const hasEnabledFields = useMemo(
    () => mtoFieldsFlat.length > 0 && mtoDisabledFieldNames.length < mtoFieldsFlat.length,
    [mtoFieldsFlat, mtoDisabledFieldNames],
  );

  // Validation schema from MTO fields only
  const validationSchema = useMemo(
    () =>
      mtoFieldsFlat.length > 0
        ? buildValidationSchema(mtoFieldsFlat, t)
        : Yup.object({}),
    [mtoFieldsFlat, t],
  );

  // Fetch MTO metadata for Details tab
  useEffect(() => {
    const fetchMtoDetails = async () => {
      if (!beneficiaryData) {
        return;
      }
      setLoading(true);
      try {
        const response = await transferService.getSupportedMTOs({
          countryCode: beneficiaryData.countryCode,
          currency: beneficiaryData.receiverCurrency,
          deliveryOption:
            beneficiaryData.deliveryOption ||
            beneficiaryData.hostToHost?.deliveryOption,
          journeyType: Util.Constants.TRANSFER_JOURNEY.TRANSFER,
          bankCode: getBankIdFromBeneficiaryDetails(beneficiaryData),
        });
        if (response?.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        const mtos = Util.Functions.mapMTOMetadata(
          response.body?.mtos || [],
          response.body?.mtosMetadata || [],
        );
        const selected =
          mtos?.find(
            (item) =>
              item.mto?.toLowerCase() === normalizedMto?.toLowerCase(),
          ) || null;
        setMtoDetails(selected);
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    };

    fetchMtoDetails();
  }, [beneficiaryData, dispatch, normalizedMto]);

  // Fetch MTO offers for Details tab
  useEffect(() => {
    const fetchOffers = async () => {
      if (!beneficiaryData?.countryCode || !beneficiaryData?.receiverCurrency || !beneficiaryData?.deliveryOption) {
        return;
      }
      try {
        const response = await transferService.getMTOsOffers({
          countryCode: beneficiaryData.countryCode,
          currency: beneficiaryData.receiverCurrency,
          deliveryOption: beneficiaryData.deliveryOption,
        });
        const body = response?.withError ? null : (response?.body ?? response);
        const mtoOffersMap = body?.mtoOffers || {};
        const offersKey = Object.keys(mtoOffersMap).find(
          (key) => key.toLowerCase() === normalizedMto?.toLowerCase(),
        );
        const offers = offersKey ? mtoOffersMap[offersKey] : [];
        setMtoOffers(offers);
      } catch (_e) {
        // Silently fail - offers are optional
      }
    };
    fetchOffers();
  }, [beneficiaryData, normalizedMto]);

  // Fetch cashback data
  useEffect(() => {
    (async function () {
      try {
        const mtoParam = normalizedMto
          ? getTransactionRequestTypesForMto(normalizedMto)
          : getAllTransactionRequestTypesForCashback();
        const response =
          await API.API_Calls.Transfers.getCashbackListInquiry(mtoParam);

        if (!response.withError) {
          setCashbackResponse(response.body);
        }
      } catch (e) {
        // Silently fail
      }
    })();
  }, [normalizedMto, beneficiaryData]);

  // Derive display name key from the adapter (for translation key objects)
  const mtoNameKey = useMemo(() => {
    if (adapter?.getMTOName) {
      return {key: adapter.getMTOName()};
    }
    return normalizedMto || 'Provider';
  }, [adapter, normalizedMto]);

  // Pre-translated display name (for plain-text contexts like VerticalCellView)
  const mtoName = useMemo(() => {
    if (adapter?.getMTOName) {
      return t(adapter.getMTOName());
    }
    return normalizedMto || 'Provider';
  }, [adapter, normalizedMto, t]);

  // Derive icon from the adapter
  const mtoIconName = useMemo(() => {
    if (adapter?.getIconPath) {
      return adapter.getIconPath();
    }
    return normalizedMto;
  }, [adapter, normalizedMto]);

  // Compute cashback value
  const cashbackValue = useMemo(() => {
    if (
      !cashbackResponse?.cashbacks ||
      cashbackResponse.cashbacks.length === 0
    ) {
      return null;
    }

    const arrayCashBack = cashbackResponse.cashbacks ?? [];

    const mapped = arrayCashBack.map((v: any) => ({
      isPercentCashback: !!v.cashbackPercentage,
      cashbackPercentage: v.cashbackPercentage,
      cashbackValue: (v.cashbackPercentage
        ? Math.min(
            (v.cashbackPercentage / 100) * 1000,
            v.capMaximumLimit ?? 0,
          )
        : v.cashbackAmount?.value
      ).toFixed(2),
    }));

    const highestCashback = mapped.reduce(
      (p: any, c: any) =>
        Number(c.cashbackValue) > Number(p.cashbackValue) ? c : p,
      {cashbackValue: '0'},
    );

    return highestCashback.isPercentCashback
      ? `${highestCashback.cashbackPercentage}%`
      : Util.Functions.MoneyFormat(highestCashback.cashbackValue, 0);
  }, [cashbackResponse]);

  // Submit handler: use buildBeneficiaryPayload + mapBeneficiaryReplaceExecutionFields
  // (same pattern as handleUpdate in InternationalBeneficiaryForm)
  const handleSubmit = useCallback(
    async (values: Record<string, any>) => {
      if (!adapter || !rawBeneficiaryData) {
        navigation.goBack();
        return;
      }

      try {
        setLoading(true);

        const beneficiaryObj = rawBeneficiaryData.beneficiary || rawBeneficiaryData;
        const activeBeneficiaryId =
          beneficiaryObj.beneficiaryId ||
          beneficiaryObj._beneficiary?.beneficiaryId;

        if (!activeBeneficiaryId) {
          dispatch(SetToast('Beneficiary ID not found', 'danger'));
          return;
        }

        // Build payload from form values + field definitions
        const commonFields = formData.groupedFields.commonFields;
        const rawPayload = buildBeneficiaryPayload(
          values,
          commonFields,
          mtoFields,
          {
            beneficiaryId: activeBeneficiaryId,
            isLocal: Boolean(beneficiaryObj.isLocal),
            receiverCurrency: beneficiaryObj.receiverCurrency || beneficiaryData?.receiverCurrency,
            countryCode: beneficiaryObj.countryCode || beneficiaryData?.countryCode,
            deliveryOption: beneficiaryObj.deliveryOption || beneficiaryData?.deliveryOption,
            nickName: beneficiaryObj.nickName,
            relationship: beneficiaryObj.relationship,
          },
        );

        // Build origin from the original structured API data
        const originPayload = {
          beneficiary: beneficiaryObj._beneficiary ?? beneficiaryObj,
          moneyTransferOperators: beneficiaryObj._moneyTransferOperators ?? {},
        };

        const editPayload = adapter.mapBeneficiaryReplaceExecutionFields(
          originPayload,
          rawPayload,
        );

        const response = await beneficiaryService.editBeneficiaryDetails(
          editPayload as any,
        );

        if (response?.withError) {
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger'),
          );
          return;
        }

        // Replace API may return a new beneficiaryId — navigate to details with updated ID
        const updatedBeneficiaryId =
          response?.body?.beneficiaryId || activeBeneficiaryId;
        dispatch(SetToast(t('beneficiaries.messages.36'), 'success'));
        AppContext.put(
          INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
          {
            beneficiaryId: updatedBeneficiaryId,
            previousBeneficiaryId: activeBeneficiaryId,
          },
          false,
          true,
        );
        navigation.navigate(BeneficiaryScreens.INTERNATIONAL_DETAILS, {
          beneficiaryId: updatedBeneficiaryId,
        });
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [adapter, rawBeneficiaryData, beneficiaryData, formData.groupedFields.commonFields, mtoFields, navigation, dispatch, t],
  );

  return {
    activeTab,
    setActiveTab,
    loading: loading || fieldsLoading,
    mtoName,
    mtoNameKey,
    mtoIconName,
    mtoDetails,
    mtoOffers,
    cashbackValue,
    // Form data — MTO fields only
    mtoFields,
    mtoInitialValues,
    validationSchema,
    mtoDisabledFieldNames,
    hasEnabledFields,
    handleSubmit,
    // BeneficiaryFormFields params
    countryCode: beneficiaryData?.countryCode,
    currencyCode: beneficiaryData?.receiverCurrency,
    deliveryOptionCode: beneficiaryData?.deliveryOption,
  };
}
