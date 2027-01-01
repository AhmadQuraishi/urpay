/**
 * Unified controller for InternationalBeneficiaryForm.
 *
 * Handles three modes detected from the registered route name:
 *   - CREATE  → INTERNATIONAL_ADD_DETAILS
 *   - EDIT    → INTERNATIONAL_EDIT
 *   - MISSING → MISSING_BENEFICIARY_DETAILS
 *
 * All hooks are called unconditionally. Mode-specific submit logic
 * is in handleCreate / handleEdit / handleMissing, selected at the end.
 *
 * Field-fetching logic (previously useInternationalBeneficiaryBase) is
 * inlined here — no separate hook file needed.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/core';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import * as Yup from 'yup';

import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import {
  getUserDetails,
  getUserAvailableBalance,
  getUserTierCode,
} from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils/index';
import { useTheme } from 'src/Theme/useTheme';

import { useMultiStepFlow } from 'src/v2/components/templates/screens/screenWithMultiSteps';
import BeneficiaryContextFlow from '../../context';
import { BeneficiaryScreens } from '../../types';

import { useInternationalTransferContext } from 'src/v2/features/transfers/features/internationalTransfer/context';
import { useTransferValidation } from 'src/v2/features/transfers/features/internationalTransfer/hooks/useTransferValidation';
import { proceedToValidation } from 'src/v2/features/transfers/features/internationalTransfer/utils/proceedToValidation';

import {
  beneficiaryService,
  mtoFactory,
  transferService,
} from 'src/v2/features/transfers/business';
import { TransferJourney } from 'src/v2/features/transfers/business/constants';

import { buildBeneficiaryPayload } from 'src/v2/features/transfers/business/utils/buildPayloadFromBeneficiaryFields';
import { getFieldValueFromBeneficiary } from 'src/v2/features/transfers/business/utils/getFieldValueFromBeneficiary';
import { buildValidationSchema } from 'src/v2/features/transfers/components/beneficiaryFormFields/utils/buildValidationSchema';
import { markFieldsAsHidden } from 'src/v2/features/transfers/utils/fieldUtils';
import { INTERNATIONAL_BENEFICIARY_CHANGE_EVENT } from 'src/v2/features/transfers/constants';
import AppContext from 'urpay/utils/AppContext';
import { BeneficiaryUtils } from '../../util/functions';

import type { BeneficiaryField } from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import type { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import type { ISanctionCheckModalRef } from 'src/v2/features/transfers/features/internationalTransfer/components';
import { FormikFormProps, FormikProps } from 'formik';

// ─── Constants ────────────────────────────────────────────────────────────────

const BENEFICIARY_TYPE = {
  OTHER: 'OTHER',
  MYSELF: 'MYSELF',
} as const;

const VISITOR_RELATIONSHIP_SELF = {
  value: 'MYSELF',
  label: 'general.relation_ship_moneygram_lov.MYSELF',
} as const;

// ─── Hook ────────────────────────────────────────────────────────────────────

export const useController = () => {
  const { t } = useTranslation();
  const formRef = useRef<FormikProps<any> | null>(null);
  // ── Common hooks ──────────────────────────────────────────────────────────
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // ── Context hooks (return null when outside their provider) ───────────────
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const transferContext = useInternationalTransferContext();
  const { performValidation } = useTransferValidation({
    context: transferContext,
  });

  // ── Selectors ─────────────────────────────────────────────────────────────
  const userDetails = useSelector(getUserDetails);
  const tierCode = useSelector(getUserTierCode);
  const userAvailableBalance = useSelector(getUserAvailableBalance);
  const isVisitor = tierCode === Util.Constants.TIER_CODES.VISITOR;
  const { AppStylesV2 } = useTheme();

  // ─── Data-Driven Detection (No Mode String) ────────────────────────────────
  // Extract params from route or context
  const { beneficiaryId, beneficiaryDetails: editBeneficiaryDetails } =
    (route.params as any) || {};
  const selectedMtoId = transferContext?.states?.selectedMtoId;
  const beneficiaryDetailsFromContext = transferContext?.states
    ?.beneficiaryDetails as any;

  // Determine intent based on available data
  const hasBeneficiaryData =
    !!editBeneficiaryDetails || !!beneficiaryDetailsFromContext;
  const hasSelectedMto = !!selectedMtoId;
  const isUpdate = hasBeneficiaryData || hasSelectedMto;
  const isEditFlow = !!editBeneficiaryDetails && !hasSelectedMto;

  // ── Derived UI state ──────────────────────────────────────────────────────
  const shouldShowBeneficiaryTypeTabs = !isUpdate;

  // ── CREATE-specific state ─────────────────────────────────────────────────
  const [beneficiaryType, setBeneficiaryType] = useState<string>(
    isVisitor ? BENEFICIARY_TYPE.MYSELF : BENEFICIARY_TYPE.OTHER
  );
  const [previousOtherData, setPreviousOtherData] = useState<
    Record<string, any>
  >({});
  const formValuesRef = useRef<Record<string, any>>({});
  const historyValuesRef = useRef<Record<string, any> | null>(
    multiStepFlow?.states?.historyValues || null
  );

  // CREATE: field-fetch params from multi-step flow context
  const createCountryCode = multiStepFlow?.states?.country?.countryCode;
  const createCurrencyCode = multiStepFlow?.states?.currency?.currencyIso3Code;
  const createDeliveryOpt = multiStepFlow?.states?.deliveryOption;
  const globalWallet = multiStepFlow?.states?.globalWallet;
  const isGlobalWalletFlow = !!globalWallet;

  // ── UPDATE-specific state ─────────────────────────────────────────────────
  const [submitting, setSubmitting] = useState(false);
  const sanctionCheckModalRef = useRef<ISanctionCheckModalRef>(null);

  // Unified data sources for UPDATE
  const beneficiaryDetails =
    editBeneficiaryDetails || beneficiaryDetailsFromContext;
  const mtoId = selectedMtoId;
  const getBeneficiaryDetails = transferContext?.getBeneficiaryDetails;

  // ── CREATE: save grouped fields to wizard context when fetched ─────────────
  const handleFieldsFetched = useCallback(
    (groupedFields: any) => {
      if (multiStepFlow?.states?.setState) {
        multiStepFlow.states.setState((prev) => ({
          ...prev,
          beneficiaryFields: groupedFields,
        }));
      }
    },
    [multiStepFlow]
  );

  // ══════════════════════════════════════════════════════════════════════════
  // Field fetching - data-driven (pass mtoId when available)
  // ══════════════════════════════════════════════════════════════════════════

  // Params for the field-fetch API call
  const baseCountryCode = !isUpdate
    ? createCountryCode
    : editBeneficiaryDetails?.countryCode ||
    beneficiaryDetailsFromContext?.countryCode;

  const baseCurrencyCode = !isUpdate
    ? createCurrencyCode
    : editBeneficiaryDetails?.receiverCurrency ||
    beneficiaryDetailsFromContext?.receiverCurrency;

  const baseDeliveryOption = !isUpdate
    ? createDeliveryOpt
    : editBeneficiaryDetails?.deliveryOption ||
    beneficiaryDetailsFromContext?.deliveryOption;

  const [commonFields, setCommonFields] = useState<BeneficiaryField[]>([]);
  const [additionalFields, setAdditionalFields] = useState<{
    [key: string]: BeneficiaryField[];
  }>({});
  const [baseLoading, setBaseLoading] = useState(true);

  // Stable ref so the callback identity doesn't re-trigger the fetch
  const onFieldsFetchedRef = useRef(
    !isUpdate ? handleFieldsFetched : undefined
  );
  useEffect(() => {
    onFieldsFetchedRef.current = !isUpdate ? handleFieldsFetched : undefined;
  }, [isUpdate, handleFieldsFetched]);

  const resolveMtoQueue = useCallback(async (): Promise<string[]> => {
    const preselected = globalWallet?.mtoType || selectedMtoId || '';
    if (preselected) return [preselected];

    const response = await transferService.getSupportedMTOs({
      countryCode: baseCountryCode!,
      currency: baseCurrencyCode!,
      deliveryOption: baseDeliveryOption!,
      journeyType: TransferJourney.ADD_BENEFICIARY,
    });

    if (response?.withError) {
      throw new Error(response.errorCode || 'UNSUPPORTED_ROUTE');
    }

    const mtos: string[] = response?.body?.mtos || [];
    const defaultMto: string | undefined = response?.body?.defaultMto;

    if (defaultMto) {
      return [defaultMto, ...mtos.filter((m) => m !== defaultMto)];
    }
    const moneygram = mtos.find((m) => m.toLowerCase() === 'moneygram');
    if (moneygram) {
      return [moneygram, ...mtos.filter((m) => m !== moneygram)];
    }
    return mtos.length > 0 ? mtos : ['moneygram'];
  }, [
    globalWallet?.mtoType,
    selectedMtoId,
    baseCountryCode,
    baseCurrencyCode,
    baseDeliveryOption,
  ]);

  const fetchFieldsForMto = useCallback(
    async (
      mtoId: string,
      params: {
        countryCode: string;
        currencyCode: string;
        deliveryOption: string;
      }
    ) => {
      const adapter = mtoFactory.getAdapter(mtoId);

      if (hasSelectedMto && beneficiaryDetailsFromContext) {
        return adapter.getMissingFields(params, beneficiaryDetailsFromContext);
      }
      return adapter.getRequiredFields(params);
    },
    [hasSelectedMto, beneficiaryDetailsFromContext]
  );

  const fetchFields = useCallback(async () => {
    if (!baseCountryCode || !baseCurrencyCode || !baseDeliveryOption) {
      return;
    }

    setBaseLoading(true);
    try {
      const params = {
        countryCode: baseCountryCode,
        currencyCode: baseCurrencyCode,
        deliveryOption: baseDeliveryOption,
      };

      const mtoQueue = await resolveMtoQueue();

      let lastError: any = null;
      for (const currentMtoId of mtoQueue) {
        try {
          const { commonFields, additionalFields } = await fetchFieldsForMto(
            currentMtoId,
            params
          );

          setCommonFields(commonFields);
          if (hasSelectedMto && beneficiaryDetailsFromContext) {
            setAdditionalFields(additionalFields);
          } else {
            setAdditionalFields(isEditFlow ? {} : additionalFields);
            onFieldsFetchedRef.current?.({ commonFields, additionalFields });
          }

          lastError = null;
          break;
        } catch (mtoError) {
          lastError = mtoError;
          console.warn(
            `MTO "${currentMtoId}" failed, trying next fallback...`,
            mtoError
          );
        }
      }

      if (lastError) {
        throw lastError;
      }
    } catch (error: any) {
      dispatch(
        SetToast(
          API.getErrorMessage(error?.errorCode || 'UNKNOWN_ERROR', error),
          'danger'
        )
      );
      setCommonFields([]);
      setAdditionalFields({});
    } finally {
      setBaseLoading(false);
    }
  }, [
    baseCountryCode,
    baseCurrencyCode,
    baseDeliveryOption,
    resolveMtoQueue,
    fetchFieldsForMto,
    hasSelectedMto,
    beneficiaryDetailsFromContext,
    isEditFlow,
    dispatch,
  ]);

  useEffect(() => {
    fetchFields();
  }, [fetchFields]);

  // Read a field's existing value from beneficiary data
  const getValueFromBeneficiary = useCallback(
    (field: BeneficiaryField) =>
      getFieldValueFromBeneficiary(
        isUpdate ? beneficiaryDetails : undefined,
        field
      ),
    [isUpdate, beneficiaryDetails]
  );

  // Displayed fields: common + additional (grouped by MTO or other category)
  const baseFields = useMemo(
    () => [...commonFields, ...Object.values(additionalFields).flat()],
    [commonFields, additionalFields]
  );

  const baseGroupedFields = useMemo(() => {
    const grouped = { commonFields, ...additionalFields };
    if (!isGlobalWalletFlow || !globalWallet?.fieldDefaults?.length)
      return grouped;
    return markFieldsAsHidden(grouped, globalWallet.fieldDefaults);
  }, [
    commonFields,
    additionalFields,
    isGlobalWalletFlow,
    globalWallet?.fieldDefaults,
  ]);

  // Validation schema built from displayed fields
  const baseSchema = useMemo(
    () =>
      baseFields.length ? buildValidationSchema(baseFields, t) : Yup.object({}),
    [baseFields, t]
  );

  // Initial values from all fields
  const allFieldsInitialValues = useMemo(() => {
    const values: Record<string, any> = {};
    baseFields.forEach((f) => {
      const existing = getValueFromBeneficiary(f);
      let value: any =
        existing !== undefined && existing !== null
          ? existing
          : f.defaultValue ?? '';

      value = BeneficiaryUtils.FormatDateFieldValue(f, existing) ?? value;
      values[f.fieldName] = value;
    });

    if (isGlobalWalletFlow && globalWallet?.fieldDefaults?.length) {
      for (const def of globalWallet.fieldDefaults) {
        values[def.fieldName] = def.value;
        // Set _option for enumerated fields so dropdown displays correctly
        const field = baseFields.find((f) => f.fieldName === def.fieldName);
        if (field?.enumeratedValues?.length) {
          const matchedOption = field.enumeratedValues.find(
            (ev: any) => ev.value === def.value
          );
          if (matchedOption) {
            values[`${def.fieldName}_option`] = matchedOption;
          }
        }
      }
    }
    return values;
  }, [baseFields, getValueFromBeneficiary, isEditFlow]);

  // ── Resolve active state based on scenario ─────────────────────────────────
  const loading = baseLoading || (hasSelectedMto && submitting);
  const shouldLockRelationship =
    (isVisitor || beneficiaryType === BENEFICIARY_TYPE.MYSELF) &&
    shouldShowBeneficiaryTypeTabs;
  const disabledFieldNames = shouldLockRelationship ? ['relationship'] : [];

  const beneficiaryTypeChips = useMemo<IChoiceChipProps<string>[]>(() => {
    const myselfChip = {
      label: { key: 'BenfContacts.Tab2' },
      payload: BENEFICIARY_TYPE.MYSELF,
      selectedIcon: {
        iconName: 'switchAccountSmall#Revamp',
        iconColor: AppStylesV2.light,
      },
      unSelectedIcon: {
        iconName: 'switchAccountSmall#Revamp',
        iconColor: AppStylesV2.content_paragraph,
      },
    };
    if (isVisitor || !shouldShowBeneficiaryTypeTabs) return [myselfChip];
    return [
      {
        label: { key: 'BenfContacts.Tab1' },
        payload: BENEFICIARY_TYPE.OTHER,
        selectedIcon: {
          iconName: 'userArrow#Revamp',
          iconColor: AppStylesV2.light,
        },
        unSelectedIcon: {
          iconName: 'userArrow#Revamp',
          iconColor: AppStylesV2.content_paragraph,
        },
      },
      myselfChip,
    ];
  }, [isVisitor, AppStylesV2, shouldShowBeneficiaryTypeTabs]);

  // accountHolderName is sent only when its field is not hidden (visibility !== 'HD')
  const isAccountHolderNameVisible = useMemo(
    () =>
      commonFields.some(
        (field) =>
          field?.fieldName === 'accountHolderName' && field?.visibility !== 'HD'
      ),
    [commonFields]
  );

  const handleSelectMyself = useCallback(() => {
    setBeneficiaryType(BENEFICIARY_TYPE.MYSELF);
    const currentData =
      formValuesRef.current ||
      multiStepFlow?.states?.beneficiaryRequest?.beneficiary ||
      {};
    setPreviousOtherData(currentData);

    if (multiStepFlow?.states?.setState) {
      const updatedData: Record<string, any> = {
        ...currentData,
        beneficiaryType: BENEFICIARY_TYPE.MYSELF,
        relationship: VISITOR_RELATIONSHIP_SELF.value,
      };
      if (userDetails) {
        const { firstName, familyName, fullName, fatherName, grandFatherName } =
          userDetails.nameEn || {};
        updatedData.fullName = fullName || '';
        updatedData.accountHolderName = isAccountHolderNameVisible
          ? fullName || ''
          : undefined;
        updatedData.firstName = firstName || '';
        updatedData.lastName = familyName || '';
        updatedData.fatherName = fatherName || '';
        updatedData.grandFatherName = grandFatherName || '';
        updatedData.nickName = '';
      }
      multiStepFlow.states.setState((prev) => ({
        ...prev,
        beneficiaryData: updatedData,
      }));
    }
  }, [multiStepFlow, userDetails, isAccountHolderNameVisible]);

  const hasInitializedVisitor = useRef(false);
  useEffect(() => {
    if (
      !isUpdate &&
      (isVisitor || beneficiaryType === BENEFICIARY_TYPE.MYSELF) &&
      !hasInitializedVisitor.current
    ) {
      hasInitializedVisitor.current = true;
      handleSelectMyself();
    }
  }, [isUpdate, isVisitor, handleSelectMyself, beneficiaryType]);

  const handleSelectOther = useCallback(() => {
    setBeneficiaryType(BENEFICIARY_TYPE.OTHER);
    hasInitializedVisitor.current = false;
    if (multiStepFlow?.states?.setState) {
      const hasOtherData = Object.values(previousOtherData).some(
        (v) => v !== '' && v !== undefined && v !== null
      );
      const dataToRestore = hasOtherData
        ? { ...previousOtherData, beneficiaryType: BENEFICIARY_TYPE.OTHER }
        : { beneficiaryType: BENEFICIARY_TYPE.OTHER };
      multiStepFlow.states.setState((prev) => ({
        ...prev,
        beneficiaryData: dataToRestore,
      }));
    }
  }, [multiStepFlow, previousOtherData]);

  // ── CREATE: initial values (merges saved context data + tab state) ────────
  const createInitialValues = useMemo(() => {
    const savedData = multiStepFlow?.states?.beneficiaryRequest?.beneficiary;
    if (savedData && Object.keys(savedData).length > 0) {
      const merged = { ...allFieldsInitialValues, ...savedData };
      if (shouldLockRelationship) {
        merged.relationship = VISITOR_RELATIONSHIP_SELF.value;
        merged.relationship_option = {
          value: VISITOR_RELATIONSHIP_SELF.value,
          label: t(
            `general.relation_ship_moneygram_lov.${VISITOR_RELATIONSHIP_SELF.value}`
          ),
        };
      }

      return merged;
    }
    if (beneficiaryType === BENEFICIARY_TYPE.MYSELF && userDetails) {
      const { firstName, familyName, fullName, fatherName, grandFatherName } =
        userDetails.nameEn || {};
      return {
        ...allFieldsInitialValues,
        fullName,
        accountHolderName: isAccountHolderNameVisible ? fullName : undefined,
        firstName,
        fatherName,
        grandFatherName,
        familyName,
        lastName: familyName,
        nickName: '',
        relationship: VISITOR_RELATIONSHIP_SELF.value,
        relationship_option: {
          value: VISITOR_RELATIONSHIP_SELF.value,
          label: t(
            `general.relation_ship_moneygram_lov.${VISITOR_RELATIONSHIP_SELF.value}`
          ),
        },
      };
    }
    return allFieldsInitialValues;
  }, [
    allFieldsInitialValues,
    beneficiaryType,
    userDetails,
    multiStepFlow?.states?.beneficiaryRequest?.beneficiary,
    shouldLockRelationship,
    isAccountHolderNameVisible,
    t,
  ]);

  // ── MISSING: initial values (pre-fill from beneficiary where available) ──
  const missingInitialValues = useMemo(() => {
    const values: Record<string, any> = {};
    baseFields.forEach((field) => {
      const existing = getValueFromBeneficiary(field);
      values[field.fieldName] =
        existing !== undefined && existing !== null
          ? existing
          : field.dataType?.toLowerCase() === 'boolean'
            ? false
            : field.defaultValue ?? '';
    });
    return values;
  }, [baseFields, getValueFromBeneficiary]);

  const initialValues = useMemo(() => {
    const historyValues = historyValuesRef.current;
    const hasHistory = historyValues && Object.keys(historyValues).length > 0;

    // CREATE: prefer saved history, then computed defaults
    // MISSING: prefer saved history, then empty defaults
    // EDIT: always from beneficiary data
    const sourceValues = !isUpdate
      ? hasHistory
        ? historyValues
        : createInitialValues
      : hasSelectedMto
        ? hasHistory
          ? historyValues
          : missingInitialValues
        : allFieldsInitialValues;

    const normalizedValues = {...sourceValues};
    baseFields.forEach((field) => {
      const normalizedDate = BeneficiaryUtils.FormatDateFieldValue(
        field,
        normalizedValues[field.fieldName]
      );
      if (normalizedDate !== undefined && normalizedDate !== null) {
        normalizedValues[field.fieldName] = normalizedDate;
      }
    });

    return normalizedValues;
  }, [
    isUpdate,
    hasSelectedMto,
    createInitialValues,
    missingInitialValues,
    allFieldsInitialValues,
    baseFields,
  ]);

  useEffect(() => {
    if (isUpdate && formRef && initialValues && !loading) {
      setTimeout(() => {
        formRef.current?.validateForm();
        Object.keys(formRef.current?.errors || {}).forEach((fieldName) => {
          formRef.current?.setFieldTouched(fieldName, true, false);
        });
      }, 300);
    }
  }, [isUpdate, formRef, initialValues, loading]);

  // ══════════════════════════════════════════════════════════════════════════
  // Submit handlers — all declared unconditionally, one selected by mode
  // ══════════════════════════════════════════════════════════════════════════

  // ── handleCreate ──────────────────────────────────────────────────────────
  const handleCreate = useCallback(
    async (values: Record<string, any>) => {
      historyValuesRef.current = values;

      if (multiStepFlow?.states?.setState) {
        multiStepFlow.states.setState((prev) => ({
          ...prev,
          historyValues: values,
        }));

        console.log(
          '🚀 ~ useController ~ createDeliveryOpt:',
          createDeliveryOpt
        );
        const beneficiaryRequest = buildBeneficiaryPayload(
          values,
          commonFields,
          additionalFields,
          {
            isLocal: false,
            receiverCurrency: createCurrencyCode,
            countryCode: createCountryCode,
            deliveryOption: createDeliveryOpt,
          }
        );

        // Global Wallet flow: wallet name isn't a form field, so inject it into the MTO payload here.
        if (isGlobalWalletFlow && globalWallet) {
          const mtoKey = Object.keys(
            beneficiaryRequest.moneyTransferOperators || {}
          )[0];
          if (mtoKey) {
            beneficiaryRequest.moneyTransferOperators![mtoKey] = {
              ...beneficiaryRequest.moneyTransferOperators![mtoKey],
              walletFullName: globalWallet.walletName,
            };
          }
        }

        console.log(
          '🚀 ~ useController ~ beneficiaryRequest:',
          beneficiaryRequest
        );

        multiStepFlow.states.setState((prev) => ({
          ...prev,
          beneficiaryRequest: beneficiaryRequest as any,
        }));
      }
      multiStepFlow?.goToScreen(BeneficiaryScreens.INTERNATIONAL_CONFIRM);
    },
    [
      multiStepFlow,
      commonFields,
      additionalFields,
      createCurrencyCode,
      createCountryCode,
      createDeliveryOpt,
      isGlobalWalletFlow,
      globalWallet,
    ]
  );

  // ── handleUpdate (for both EDIT and MISSING flows) ───────────────────────
  const handleUpdate = useCallback(
    async (values: Record<string, any>) => {
      if (hasSelectedMto) historyValuesRef.current = values;

      const activeBeneficiaryId =
        beneficiaryId || beneficiaryDetails?.beneficiaryId;

      if (!activeBeneficiaryId) {
        dispatch(SetToast('Beneficiary ID not found', 'danger'));
        return;
      }

      try {
        setSubmitting(true);

        const rawPayload = buildBeneficiaryPayload(
          values,
          commonFields,
          additionalFields,
          {
            beneficiaryId: String(activeBeneficiaryId),
            isLocal: Boolean(beneficiaryDetails?.isLocal),
            receiverCurrency:
              beneficiaryDetails?.receiverCurrency || baseCurrencyCode,
            countryCode: beneficiaryDetails?.countryCode || baseCountryCode,
            deliveryOption:
              beneficiaryDetails?.deliveryOption || baseDeliveryOption,
            nickName: values.nickName || beneficiaryDetails?.nickName,
            relationship:
              values.relationship || beneficiaryDetails?.relationship,
          }
        );

        const activeMto =
          Object.keys(rawPayload.moneyTransferOperators ?? {})[0] ||
          selectedMtoId ||
          'moneygram';
        const adapter = mtoFactory.getAdapter(activeMto);
        // Use the original structured API data (not the flat/mapped version)
        const originPayload: typeof rawPayload = {
          beneficiary: beneficiaryDetails?._beneficiary ?? beneficiaryDetails,
          moneyTransferOperators:
            beneficiaryDetails?._moneyTransferOperators ?? {},
        };
        const editPayload = adapter.mapBeneficiaryReplaceExecutionFields(
          originPayload,
          rawPayload
        );

        const response = await beneficiaryService.editBeneficiaryDetails(
          editPayload as any
        );

        if (response?.withError) {
          dispatch(
            SetToast(
              API.getErrorMessage(response.errorCode) ||
              'Failed to update beneficiary details',
              'danger'
            )
          );
          return;
        }

        const updatedBeneficiaryId =
          response?.body?.beneficiaryId ?? activeBeneficiaryId;
        const beneficiaryChangePayload = {
          beneficiaryId: updatedBeneficiaryId,
          previousBeneficiaryId: String(activeBeneficiaryId),
        };

        AppContext.put(
          INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
          beneficiaryChangePayload,
          false,
          true
        );

        if (isEditFlow) {
          dispatch(SetToast(t('beneficiaries.messages.36'), 'success'));
          navigation.goBack();
          return;
        }

        // For MISSING mode in transfer context: refresh and validate
        if (hasSelectedMto && getBeneficiaryDetails) {
          const refreshSuccess = await getBeneficiaryDetails(
            updatedBeneficiaryId
          );

          if (refreshSuccess && mtoId) {
            try {
              const freshDetails =
                await beneficiaryService.getBeneficiaryDetails(
                  updatedBeneficiaryId
                );

              if (freshDetails?.withError) {
                dispatch(
                  SetToast(
                    API.getErrorMessage(freshDetails.errorCode) ||
                    'Failed to refresh beneficiary details',
                    'danger'
                  )
                );
                return;
              }

              if ((freshDetails as any)?.body?.isSanction) {
                sanctionCheckModalRef.current?.open();
                return;
              }

              await transferContext?.setValues?.({
                beneficiaryDetails: freshDetails?.body,
                deliveryOption: freshDetails?.body?.deliveryOption,
                beneficiaryId: updatedBeneficiaryId,
              });

              // Go back from the missing-details screen first,
              // then proceed to validation from the previous screen.
              navigation.goBack();

              await proceedToValidation({
                context: transferContext,
                userAvailableBalance: userAvailableBalance || 0,
                performValidation,
                overrideBeneficiaryId: updatedBeneficiaryId,
                overrideBeneficiaryDetails: freshDetails?.body,
                skipMissingDetailsCheck: true,
              });
            } catch {
              navigation.goBack();
            }
          }
        }
      } catch (error: any) {
        dispatch(
          SetToast(
            API.getErrorMessage(error?.errorCode) || 'An error occurred',
            'danger'
          )
        );
      } finally {
        setSubmitting(false);
      }
    },
    [
      beneficiaryId,
      beneficiaryDetails,
      commonFields,
      additionalFields,
      hasSelectedMto,
      baseCountryCode,
      baseCurrencyCode,
      baseDeliveryOption,
      dispatch,
      navigation,
      isEditFlow,
      mtoId,
      getBeneficiaryDetails,
      transferContext,
      userAvailableBalance,
      performValidation,
    ]
  );

  // ── Unified submit: data-driven handler selection ──────────────────────────
  const handleSubmit = isUpdate ? handleUpdate : handleCreate;

  // ── Determine mode for the view ───────────────────────────────────────────
  const mode = hasSelectedMto ? 'MISSING' : isEditFlow ? 'EDIT' : 'CREATE';

  // ── Breadcrumb: countryName › deliveryOption › currency (CREATE only) ─────
  const transferPathLabel = useMemo(() => {
    if (mode !== 'CREATE') return undefined;
    return [
      Util.Functions.getCountryNameFromCode(createCountryCode) ||
      createCountryCode,
      t(`beneficiaries.${createDeliveryOpt}`),
      createCurrencyCode,
    ].join(' › ');
  }, [mode, createCountryCode, createDeliveryOpt, createCurrencyCode, t]);

  // ── Return ────────────────────────────────────────────────────────────────
  return {
    // Fields & form
    groupedFields: baseGroupedFields,
    initialValues,
    validationSchema: baseSchema,
    loading,
    handleSubmit,
    handleRetry: fetchFields,

    // Mode & context
    mode,
    deliveryOption: isUpdate
      ? beneficiaryDetails?.deliveryOption || baseDeliveryOption
      : createDeliveryOpt,
    countryCode: isUpdate
      ? beneficiaryDetails?.countryCode || baseCountryCode
      : createCountryCode,
    currencyCode: isUpdate
      ? beneficiaryDetails?.receiverCurrency || baseCurrencyCode
      : createCurrencyCode,

    // Breadcrumb (CREATE only)
    transferPathLabel,

    // Beneficiary type tabs (CREATE only)
    beneficiaryType,
    beneficiaryTypeChips,
    shouldShowBeneficiaryTypeTabs,
    disabledFieldNames,
    formValuesRef,
    handleSelectMyself,
    handleSelectOther,

    // UPDATE (EDIT + MISSING)
    sanctionCheckModalRef,

    formRef,
  };
};

export default useController;
