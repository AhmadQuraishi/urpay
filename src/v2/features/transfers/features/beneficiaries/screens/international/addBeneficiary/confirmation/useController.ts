/**
 * Controller for Confirmation Screen (Blind Screen)
 *
 * Presents beneficiaryRequest data as-is and validates/confirms using the same structure.
 * No complex transformations - direct data binding and submission.
 */

import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { useMultiStepFlow } from 'src/v2/components/templates/screens/screenWithMultiSteps';
import BeneficiaryContextFlow from '../../../../context';
import { BeneficiaryScreens } from '../../../../types';
import API from 'urpay/api';
import { beneficiaryService, mtoFactory } from 'src/v2/features/transfers/business';
import { IKeyValViewProps } from 'src/v2/components/molecules/KeyValCellView';

export const useController = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const multiStepFlow = useMultiStepFlow(BeneficiaryContextFlow);
  const [loading, setLoading] = useState(false);

  // Get beneficiary data from context
  const beneficiaryRequest = multiStepFlow!.states.beneficiaryRequest;
  console.log("🚀 ~ useController ~ beneficiaryRequest from context:", multiStepFlow?.states?.beneficiaryRequest)
  const defaultMto = Object.keys(beneficiaryRequest!.moneyTransferOperators!)[0] || 'MoneyGram';
  const adapter = mtoFactory.getAdapter(defaultMto);
  const beneficiaryDataToDisplay = adapter.mapBeneficiaryCreationConfirmationFields(beneficiaryRequest!);
  console.log("🚀 ~ useController ~ beneficiaryRequest:", beneficiaryRequest)
  const country = multiStepFlow?.states?.country;
  const currency = multiStepFlow?.states?.currency;

  // Map of keys whose values should be translated via {key: pattern}
  const TRANSLATABLE_KEYS: Record<string, (value: string) => string> = {
    deliveryOption: (v) => `beneficiaries.${v}`,
  };

  // Build display items directly from beneficiaryRequest
  const displayBeneficiaryDetailsItems = useMemo((): IKeyValViewProps[] => {
    const items: IKeyValViewProps[] = [];
    Object.entries(beneficiaryDataToDisplay?.beneficiary || {}).forEach(([key, value]) => {
      if (value && typeof value !== 'object') { // Only include primitive values for direct display
        const translationBuilder = TRANSLATABLE_KEYS[key];
        items.push({
          id: key,
          title: { key: `beneficiaries.creation.form.${key}.label` },
          subtitle: translationBuilder
            ? { key: translationBuilder(String(value)) }
            : String(value),
        });
      }
    });


    return items;
  }, [beneficiaryDataToDisplay]);


  // Build display items directly from beneficiaryRequest
  const displayMoneyTransferOperatorsItems = useMemo((): IKeyValViewProps[] => {
    const items: IKeyValViewProps[] = [];

    Object.entries(beneficiaryDataToDisplay?.moneyTransferOperators || {}).forEach(([key, value]) => {
      if (value) {
        Object.entries(value).forEach(([subKey, subValue]) => {
          // check  subValue is not empty and exclude some fields like agentId which is not relevant for display
          if (subValue) {
            items.push({
              id: `${key}.${subKey}`,
              title: { key: `beneficiaries.creation.form.${subKey}.label` },
              subtitle: String(subValue),
            });
          }
        });
      }
    });
    return items;
  }, [beneficiaryDataToDisplay]);



  // Group items into a single card for presentation
  const groupedSummaries = useMemo(() => {
    const cards: Array<{ groupKey: string; displayLabel: string; data: IKeyValViewProps[] }> = [];

    if (displayBeneficiaryDetailsItems.length > 0) {
      cards.push({
        groupKey: 'beneficiaryData',
        displayLabel: t('beneficiaries.creation.confirm.details'),
        data: displayBeneficiaryDetailsItems,
      });
    }

    if (displayMoneyTransferOperatorsItems.length > 0) {
      cards.push({
        groupKey: 'moneyTransferOperators',
        displayLabel: t(
          `beneficiaries.creation.confirm.${beneficiaryRequest?.beneficiary?.deliveryOption?.toLowerCase()}`
        ),
        data: displayMoneyTransferOperatorsItems,
      });
    }

    return { cards };
  }, [displayBeneficiaryDetailsItems, displayMoneyTransferOperatorsItems, beneficiaryRequest, t]);

  // Handle validation and confirmation - submit beneficiaryRequest as-is
  const handleConfirm = useCallback(async () => {
    if (!country || !currency) {
      dispatch(SetToast('Missing required information', 'danger'));
      return;
    }

    if (!beneficiaryRequest || Object.keys(beneficiaryRequest).length === 0) {
      dispatch(SetToast('No beneficiary data to submit', 'danger'));
      return;
    }

    setLoading(true);
    try {
      // Validate beneficiary using the direct structure
      const response = await beneficiaryService.validateInternationalBeneficiary(
        adapter.mapBeneficiaryCreationValidationFields(beneficiaryRequest as any)
      );

      // Check validation result
      if (
        response.withError ||
        response.body?.subErrors ||
        response.body?.details
      ) {
        let errorMessage =
          response.body?.subErrors?.[0]?.message ||
          response.body?.details ||
          'Validation failed';

        if (response.errorCode && response.withError) {
          const errorObj = API.getErrorMessage(response.errorCode, '');
          errorMessage =
            typeof errorObj === 'string'
              ? errorObj
              : errorObj.message || errorMessage;
        }

        dispatch(SetToast(errorMessage, 'danger'));
        return;
      }

      // Store beneficiaryRequest directly in context for OTP screen
      if (multiStepFlow?.states?.setState) {
        multiStepFlow.states.setState((prev) => ({
          ...prev,
          validationPayload: beneficiaryRequest,
        }));
      }

      // Navigate to OTP screen if validation passes
      multiStepFlow?.goToScreen(BeneficiaryScreens.INTERNATIONAL_OTP);
    } catch (error: any) {
      let errorMessage = error.message || 'Something went wrong';
      if (error.errorCode) {
        const errorObj = API.getErrorMessage(error.errorCode, '');
        errorMessage =
          typeof errorObj === 'string'
            ? errorObj
            : errorObj.message || errorMessage;
      }
      dispatch(SetToast(errorMessage, 'danger'));
    } finally {
      setLoading(false);
    }
  }, [country, currency, beneficiaryRequest, multiStepFlow, dispatch]);

  return {
    handleConfirm,
    loading,
    groupedSummaries,
  };
};

export default useController;
