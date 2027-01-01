import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions";
import { getUserAvailableBalance, getUserTierDetails, getUserWallets } from "urpay/redux/redux.selectors";
import { Util } from "urpay/utils/index";
import { t } from "i18next";
import _ from "lodash";
import { useLimitConsumption } from "src/v2/hooks/useLimitConsumption";
import { VALIDATION_MODE } from "./constants";

// CARD (default) preserves the original CIN_CARD_VISA min/max check used by top-up screens.
// TRANSFER runs the daily/monthly outgoing-limit check used by transfer screens.
export type ValidationMode = (typeof VALIDATION_MODE)[keyof typeof VALIDATION_MODE];

interface IControllerProps {
    initialAmount?: string;
    consumptionType?: 'INCOMING' | 'OUTGOING';
    onSubmit?: (amount: number) => void;
    validationMode?: ValidationMode;
    skipValidation?: boolean;
    transactionRequestTypeId?: string;
}

const useController = ({
    initialAmount,
    consumptionType,
    onSubmit,
    validationMode = VALIDATION_MODE.CARD,
    skipValidation,
    transactionRequestTypeId,
}: IControllerProps) => {
    const isValidationModeCard = useMemo(
      () => validationMode === VALIDATION_MODE.CARD,
      [validationMode]
    );

    const [amount, setAmount] = useState(initialAmount || '');
    const availableBalance = useSelector(getUserAvailableBalance);
    const {limit, getConsumption} = useLimitConsumption();
    const dispatch = useDispatch();
    const userTierDetails = useSelector(getUserTierDetails);
    const userWallets = useSelector(getUserWallets);

    useEffect(() => {
        if(consumptionType && userWallets[0]?.id){
            getConsumption(userWallets[0].id, consumptionType, transactionRequestTypeId);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userWallets[0]?.id, consumptionType])

    const onAmountChange = useCallback( (value: string | number) => {

        setAmount(value.toString()); // only update if valid

    }, [limit,consumptionType,userWallets,amount]);

    // TRANSFER branch: exact copy of screenWithTransferAmount's validateAndSubmit logic.
    const validateAndSubmitTransfer = useCallback(() => {
      if (Number(amount) <= 0 || amount === undefined || amount === '') {
        return;
      }

      if (!skipValidation) {
        if (Number(amount) > limit.totalDailyOutgoingRemainingLimit) {
          dispatch(SetToast(t('CashATMs.NoBalace.ErrorMsg3'), 'danger'));
          return;
        } else if (Number(amount) > limit.totalMonthlyOutgoingRemainingLimit) {
          dispatch(SetToast(t('CashATMs.NoBalance.ErrorMsg2'), 'danger'));
          return;
        }
      }

      onSubmit?.(Number(amount));
    }, [amount, limit, onSubmit, skipValidation]);

    // CARD branch: original screenWithEnterAmount validateAndSubmit logic, untouched.
    const validateAndSubmitCard = useCallback(() => {
      if (Number(amount) <= 0 || amount === undefined || amount === '') {
        dispatch(SetToast(t('topUp.messages.11'), 'danger', false));
        return;
      }
      const visaLimit = _.find(userTierDetails?.allowedTransactionRequestTypes, {
        transactionRequestTypeCode: 'CIN_CARD_VISA',
      });
      if (Number(amount) > visaLimit?.maxTransactionAmountLimit) {
        dispatch(
          SetToast(
            t('general.messages.44', {
              limit: Util.Functions.MoneyFormat(
                visaLimit?.maxTransactionAmountLimit
              ),
            }),
            'danger'
          )
        );
        return;
      } else if (Number(amount) < visaLimit?.minTransactionAmountLimit) {
        dispatch(
          SetToast(
            t('general.messages.45', {
              limit: Util.Functions.MoneyFormat(
                visaLimit?.minTransactionAmountLimit
              ),
            }),
            'danger'
          )
        );
        return;
      }
      onSubmit?.(Number(amount));
    }, [amount, userTierDetails, onSubmit]);

    const validateAndSubmit = isValidationModeCard
      ? validateAndSubmitCard
      : validateAndSubmitTransfer;

    const dailyLimit = useMemo(() => {
      return consumptionType === 'INCOMING' ? limit.totalDailyIncomingRemainingLimit : limit.totalDailyOutgoingRemainingLimit;
    }, [limit, consumptionType]);

    const isAmountInvalid = useMemo(() => {
      const numAmount = Number(amount);
      return !amount || numAmount <= 0 || numAmount > dailyLimit;
    }, [amount, dailyLimit]);
  return { amount,onAmountChange,availableBalance,limit,validateAndSubmit,dailyLimit,isAmountInvalid,isValidationModeCard };
};

export default useController;
