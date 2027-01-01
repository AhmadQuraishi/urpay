// @ts-nocheck
import { useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { getUserAvailableBalance } from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils';
import i18n from 'src/i18next/i18n';
import { FormConfig } from 'src/v2/components/organisms/formBuilder/types';
import { useInternationalTransferContext } from '../../context/useInternationalTransferContext';
import { useTransferValidation } from '../../hooks/useTransferValidation';
import { proceedToValidation } from '../../utils/proceedToValidation';

export const useController = () => {
    const context = useInternationalTransferContext();
    const initialValues = {
        purposeOfTransfer: context?.states?.purposeOfTransfer ?? '',
    };
    console.log("🚀 ~ useController ~ context:", context?.states?.purposeOfTransfer)
    const userAvailableBalance = useSelector(getUserAvailableBalance);
    const { performValidation, isValidating } = useTransferValidation({ context });

    const formConfig: FormConfig | null = useMemo(() => {
        const rawConfig = Util.RemoteConfig.getInternationalTransferConfig()?.highRiskForm;
        if (!rawConfig) return null;
        return rawConfig;
    }, []);
  
    const handleSubmit = useCallback(
        async (values: Record<string, unknown>) => {
            if (isValidating) return;
            context.states.amlExtraData = values;
            // Skip missing details: already checked on the purpose screen
            await proceedToValidation({
                context,
                userAvailableBalance: userAvailableBalance || 0,
                performValidation,
                overrideBeneficiaryId: context?.states?.beneficiaryDetails?.beneficiaryId,
                skipMissingDetailsCheck: true,
                amlExtraData: values
            });
        },
        [context, isValidating, performValidation, userAvailableBalance],
    );

    return { formConfig, handleSubmit, isValidating, initialValues };
};
