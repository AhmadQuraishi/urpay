import {useMemo, useCallback} from 'react';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {MTO_STATUS} from '../../constants';
import {IInternationalTransferContext} from '../../types';
import {IDropDownOption} from 'src/v2/components/organisms/form/dropDownListField';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {IMTOMeta} from 'src/v2/features/transfers/business/types';
import {LabelTranslationType} from 'src/v2/components/atoms/text';

interface IProviderOption extends Omit<IDropDownOption, 'label'> {
  status?: string;
  meta?: IMTOMeta;
  name?: string;
  label?: IDropDownOption['label'] | string;
  value?: string;
}

export interface IMTOCardControllerProps {
  option: IProviderOption;
  context: IInternationalTransferContext;
}

export interface IMTOCardController {
  // State

  // Derived values
  status: string;
  meta: IMTOMeta;
  rate: string | number | undefined;
  fee: number | undefined;
  vat: number | undefined;
  iconPath: string | undefined;
  mainMetadata: Array<Record<string, unknown>>;
  fromSAR: boolean;
  includeFeesAndVatOnSender: boolean;
  receiverCurrency: string;
  providerName: string;
  displayAmount: number | undefined;
  isDisabledCondition: boolean;
  hasRequiredData: boolean;

  // Functions
  getHintMessage: () => LabelTranslationType | null;
  getIconPath: (slider?: boolean) => string;
}

export const useController = ({
  option,
  context,
}: IMTOCardControllerProps): IMTOCardController => {
  // Get MTO status from option meta
  const status = option?.status || option?.meta?.status || MTO_STATUS.LOADING;
  const meta: IMTOMeta = (option?.meta || {}) as IMTOMeta;
  const rate = meta.exchangeRate;
  const fee = meta.fee || meta.MTOFees || 0;
  const vat = meta.vat || 0;
  const iconPath =
    meta.iconPath ||
    meta.iconName ||
    (meta.meta as IMTOMeta | undefined)?.iconPath;
  const mainMetadata = meta.mainMetadata || [];
  const fromSAR = context?.states?.fromSAR ?? true;
  const includeFeesAndVatOnSender =
    context?.states?.includeFeesAndVatOnSender ?? false;
  // Get receiverCurrency from context (receiverCurrency) - calculated from context, changeable via setValues
  const receiverCurrency =
    context?.states?.receiverCurrency?.currencyIso3Code || 'USD';
  const providerName =
    typeof option?.name === 'string'
      ? option.name
      : typeof option?.label === 'string'
        ? option.label
        : typeof option?.value === 'string'
          ? option.value
          : '';

  // Match old implementation logic (lines 709-717 from transferOptions.js)
  const displayAmount = useMemo(() => {
    return fromSAR
      ? includeFeesAndVatOnSender
        ? meta.receiveAmount
        : meta.receiveAmountIncludeFeesAndVat
      : includeFeesAndVatOnSender
        ? meta.sendAmountIncludeFeesAndVat
        : meta.sendAmount;
  }, [
    fromSAR,
    includeFeesAndVatOnSender,
    meta.receiveAmount,
    meta.receiveAmountIncludeFeesAndVat,
    meta.sendAmount,
    meta.sendAmountIncludeFeesAndVat,
  ]);

  // Disabled condition: disable MTO card if calculated amounts are negative
  // When fromSAR=true: check receiveAmount (what receiver gets)
  // When fromSAR=false: check sendAmount (what sender sends)
  const isDisabledCondition = useMemo(() => {
    return includeFeesAndVatOnSender
      ? (meta.sendAmountIncludeFeesAndVat ?? 0) < 1 ||
          (meta.receiveAmount ?? 0) < 1
      : (meta.sendAmount ?? 0) < 1 ||
          (meta.receiveAmountIncludeFeesAndVat ?? 0) < 1;
  }, [
    includeFeesAndVatOnSender,
    meta.receiveAmount,
    meta.sendAmount,
    meta.sendAmountIncludeFeesAndVat,
  ]);

  // Check if required data is available
  const hasRequiredData = useMemo(() => {
    return (
      displayAmount !== undefined &&
      displayAmount !== null &&
      rate !== undefined &&
      rate !== null
    );
  }, [displayAmount, rate]);

  const getHintMessage = useCallback(() => {
    if (isDisabledCondition) {
      return {key: 'IntTransfer.Toggle.Hint'};
    }
    return null;
  }, [isDisabledCondition]);

  const getIconPath = useCallback(
    (slider: boolean = false): string => {
      if (!providerName) return '';

      try {
        const adapter = mtoFactory.getAdapter(providerName);
        if (adapter.getIconPath) {
          const iconPath = adapter.getIconPath();
          // Special handling for WU slider
          if (slider && iconPath === 'WU') {
            return 'WUHeaderLogoSlider';
          }
          return iconPath;
        }
      } catch {
        // Fallback if adapter not found
      }

      return providerName || '';
    },
    [providerName]
  );

  return {
    // State
    // Derived values
    status: status as string,
    meta,
    rate,
    fee,
    vat,
    iconPath,
    mainMetadata,
    fromSAR,
    includeFeesAndVatOnSender,
    receiverCurrency,
    providerName,
    displayAmount,
    isDisabledCondition,
    hasRequiredData,

    // Functions
    getHintMessage,
    getIconPath,
  };
};
