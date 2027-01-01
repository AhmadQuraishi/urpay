import {useCallback, useState, useRef} from 'react';
import {Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {PROMO_CODE_STATUS} from '../../constants';
import {IPromoCodeModalRef} from '../promoCodeModal';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {usePromoCodeValidation} from '../../hooks/usePromoCodeValidation';

export interface IPromoCodeControllerProps {
  scrollRef?: React.RefObject<{scrollToEnd?: () => void}>;
}

export interface IPromoCodeController {
  // State
  promoCodeValue: string;
  promoCodeStatus: PROMO_CODE_STATUS;
  promoMessage: {
    type: 'success' | 'error';
    text: string;
  } | null;
  promoCodeModalRef: React.RefObject<IPromoCodeModalRef>;

  // Derived values
  isRemoveAction: boolean;
  isLoading: boolean;
  isDisabled: boolean;
  showViewPromoCodes: boolean;

  // Actions
  setPromoCodeValue: (value: string) => void;
  handlePromoCodeAction: () => Promise<void>;
  handleViewPromoCodes: () => void;
  handlePromoCodeSelect: (promoCode: string) => void;
  handleInputFocus: () => void;
}

export const useController = ({
  scrollRef,
}: IPromoCodeControllerProps): IPromoCodeController => {
  const {t} = useTranslation();
  const context = useInternationalTransferContext();
  const promoCodeModalRef = useRef<IPromoCodeModalRef>(null);
  const [promoCodeValue, setPromoCodeValue] = useState('');
  const [promoCodeStatus, setPromoCodeStatus] = useState<PROMO_CODE_STATUS>(
    PROMO_CODE_STATUS.IDLE
  );
  const [promoMessage, setPromoMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Get transfer option from context
  const transferOption = context?.states?.selectedMtoId || '';

  // Promo code validation hook
  const {validatePromoCode: validatePromoCodeHook} =
    usePromoCodeValidation({context});

  const handlePromoCodeAction = useCallback(async () => {
    if (
      promoCodeStatus === PROMO_CODE_STATUS.IDLE ||
      promoCodeStatus === PROMO_CODE_STATUS.APPLYING
    ) {
      setPromoCodeStatus(PROMO_CODE_STATUS.APPLYING);
      setPromoMessage(null);
      try {
        const amount = await validatePromoCodeHook(promoCodeValue);
        if (amount && Number(amount) > 0) {
          setPromoMessage({
            type: 'success',
            text: t('beneficiaries.promoCode.message.valid', {
              amount: (Number(amount) * 1.15).toFixed(2),
            }),
          });
        } else {
          setPromoMessage({
            type: 'success',
            text:
              transferOption === Util.Constants.TRANSFER_OPTIONS.TRANSFAST
                ? t('PromoCode.SuccessHint2')
                : t('IntTransfer.PromoCode.Success'),
          });
        }
        setPromoCodeStatus(PROMO_CODE_STATUS.APPLIED);
        // Store promo code in context for confirmation validation
        context?.setValues?.({promoCode: promoCodeValue});
      } catch (e: unknown) {
        const errorMessage =
          e && typeof e === 'object' && 'message' in e
            ? (e as {message?: string}).message
            : String(e);
        if (errorMessage === 'SELF' || e === 'SELF') {
          setPromoMessage({
            type: 'error',
            text: t('IntTransfer.ReferralCode.ErrorMsg'),
          });
        } else if (
          e &&
          typeof e === 'object' &&
          'errorCode' in e &&
          (e as {errorCode?: string}).errorCode === 'E550034'
        ) {
          const errorObj = e as {description?: string};
          const amountValue =
            /\[([^\]]+)\]/g.exec(errorObj.description || '')?.[1] || '';
          setPromoMessage({
            type: 'error',
            text: t('errorCodes.E550034', {value: amountValue}),
          });
        } else {
          const errorObj = e as {errorCode?: string} | undefined;
          const errorCodeStr =
            errorObj?.errorCode && typeof errorObj.errorCode === 'string'
              ? errorObj.errorCode
              : undefined;
          const errorMessage = API.getErrorMessage(
            errorCodeStr,
            e as string | undefined
          );
          setPromoMessage({
            type: 'error',
            text:
              (typeof errorMessage === 'string' ? errorMessage : '') ||
              t('beneficiaries.promoCode.message.invalid'),
          });
        }
        setPromoCodeStatus(PROMO_CODE_STATUS.IDLE);
      }
    } else if (
      promoCodeStatus === PROMO_CODE_STATUS.APPLIED ||
      promoCodeStatus === PROMO_CODE_STATUS.REMOVING
    ) {
      setPromoCodeStatus(PROMO_CODE_STATUS.REMOVING);
      try {
        await validatePromoCodeHook('');
      } catch (e) {
        // Ignore errors on removal
      } finally {
        setPromoCodeValue('');
        setPromoCodeStatus(PROMO_CODE_STATUS.IDLE);
        setPromoMessage(null);
        // Clear promo code from context
        context?.setValues?.({promoCode: undefined});
      }
    }
  }, [
    promoCodeValue,
    promoCodeStatus,
    validatePromoCodeHook,
    transferOption,
    t,
  ]);

  const handleViewPromoCodes = useCallback(() => {
    // promoCodeModalRef.current?.open();
  }, []);

  const handlePromoCodeSelect = useCallback((promoCode: string) => {
    setPromoCodeValue(promoCode);
  }, []);

  const handleInputFocus = useCallback(() => {
    if (scrollRef?.current && Platform.OS === 'android') {
      setTimeout(() => {
        if (scrollRef.current?.scrollToEnd) {
          scrollRef.current.scrollToEnd();
        }
      }, 500);
    }
  }, [scrollRef]);

  // Derived values
  const isRemoveAction =
    promoCodeStatus === PROMO_CODE_STATUS.APPLIED ||
    promoCodeStatus === PROMO_CODE_STATUS.REMOVING;
  const isLoading =
    promoCodeStatus === PROMO_CODE_STATUS.APPLYING ||
    promoCodeStatus === PROMO_CODE_STATUS.REMOVING;
  const isDisabled =
    promoCodeValue.trim().length === 0 ||
    promoCodeStatus === PROMO_CODE_STATUS.APPLYING ||
    promoCodeStatus === PROMO_CODE_STATUS.REMOVING;

  // Only show "View Promo codes" for MoneyGram
  // const showViewPromoCodes =
  //   transferOption === Util.Constants.TRANSFER_OPTIONS.MONEYGRAM;
  const showViewPromoCodes = false;

  return {
    // State
    promoCodeValue,
    promoCodeStatus,
    promoMessage,
    promoCodeModalRef,

    // Derived values
    isRemoveAction,
    isLoading,
    isDisabled,
    showViewPromoCodes,

    // Actions
    setPromoCodeValue,
    handlePromoCodeAction,
    handleViewPromoCodes,
    handlePromoCodeSelect,
    handleInputFocus,
  };
};
