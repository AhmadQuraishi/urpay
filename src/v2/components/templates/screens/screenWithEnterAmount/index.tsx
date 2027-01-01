import View from 'src/v2/components/atoms/view';
import { IScreenProps } from '../screen';
import { IButtonProps } from 'src/v2/components/atoms/button';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import useController, { ValidationMode } from './controller';
import { VALIDATION_MODE, LABEL_TYPE } from './constants';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Text from 'src/v2/components/atoms/text';
import SuggestedAmounts from 'src/v2/components/molecules/suggestedAmounts';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import AmountInput from 'src/v2/components/molecules/amountInput';
import LimitConsumptionView from 'src/v2/components/molecules/limitConsumptionView';
import { StyleProp, ViewStyle } from 'react-native';
import ScreenWithScroll from '../screenWithScroll';
import { IScreenFooterProps } from 'src/v2/components/molecules/screenFooter';
import ChoiceBar, {
  IChoiceChipProps,
} from 'src/v2/components/organisms/choiceBar';
import { useTheme } from 'src/Theme/useTheme';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';
import { useKeyboardVisible } from 'src/v2/hooks/useKeyboardVisible';

const SAR_CURRENCIES = ['sar', 'SAR', 'ريال', '﷼'];

export interface IScreenWithEnterAmountProps extends IScreenProps {
  initialAmount?: string;
  buttonProps?: IButtonProps;
  consumptionType?: 'INCOMING' | 'OUTGOING';
  onSubmit?: (amount: number) => void;
  paymentType?: 'APPLE_PAY' | 'CARD' | 'LOYALTY';
  validateAmountOnSubmit?: boolean;
  suggestedAmounts?: Array<string | number>;
  isDecimal?: boolean;
  screenStyle?: {
    style?: StyleProp<ViewStyle>;
    contentStyle?: StyleProp<ViewStyle>;
  };
  currencies?: string[];
  onCurrencyChange?: (currency: string) => void;
  lableType?: (typeof LABEL_TYPE)[keyof typeof LABEL_TYPE];
  skipBalanceCheck?: boolean;
  skipValidation?: boolean;
  transactionRequestTypeId?: string;
  validationMode?: ValidationMode;
  maxValue?: number;
  showAmountWithButton?: boolean;
  children?: React.ReactNode;
}

const ScreenWithEnterAmount: React.FC<IScreenWithEnterAmountProps> = ({
  headerProps = {
    headerLabel: { key: 'neoC&P.AmountM.Title1' },
    closeIndicator: 'BOTH' as const,
  },
  searchProps,
  filterProps,
  footerProps,
  initialAmount,
  consumptionType,
  buttonProps,
  suggestedAmounts,
  screenStyle,
  validateAmountOnSubmit = false,
  isDecimal = true,
  onSubmit,
  currencies = [],
  onCurrencyChange,
  lableType = LABEL_TYPE.BALANCE,
  skipBalanceCheck,
  skipValidation,
  transactionRequestTypeId,
  validationMode = VALIDATION_MODE.CARD,
  maxValue,
  showAmountWithButton = false,
  enableKeyboardAvoidance = true,
  children,
}) => {
  const style = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>(
    currencies?.[0] ?? 'SAR'
  );

  useEffect(() => {
    if (currencies?.length > 0 && !selectedCurrency) {
      setSelectedCurrency(currencies[0]);
    }
  }, [currencies]);

  const { amount, onAmountChange, availableBalance, limit, validateAndSubmit, dailyLimit, isAmountInvalid, isValidationModeCard } =
    useController({
      initialAmount,
      consumptionType,
      onSubmit,
      validationMode,
      skipValidation,
      transactionRequestTypeId,
    });

  const handleCurrencyChange = useCallback(
    (currency: string) => {
      onAmountChange('');
      setSelectedCurrency(currency);
      onCurrencyChange?.(currency);
    },
    [onCurrencyChange, onAmountChange]
  );

  const currencyChipsList: IChoiceChipProps<string>[] = useMemo(() => {
    return currencies.map((currencyName) => ({
      label: currencyName,
      payload: currencyName,
      style: {
        height: 45,
        width:
          (getScreenWidth() - AppStylesV2.page_padding * 3) / currencies.length,
      },
    }));
  }, [currencies]);

  const renderCurrencyTabs = useMemo(() => {
    if (currencies.length <= 1 || !selectedCurrency) return null;

    return (
      <View style={style.currencyTabsContainer}>
        <ChoiceBar
          chipsList={currencyChipsList}
          onPress={handleCurrencyChange}
          initialIndex={currencies.indexOf(selectedCurrency)}
        />
      </View>
    );
  }, [currencies, currencyChipsList, handleCurrencyChange, selectedCurrency]);

  const renderSuggestedAmounts = useMemo(() => {
    if (!suggestedAmounts?.length) return null;
    return (
      <SuggestedAmounts
        style={style.suggestedAmountsContainer}
        onSelect={onAmountChange}
        amounts={suggestedAmounts}
      />
    );
  }, [suggestedAmounts, onAmountChange, style.suggestedAmountsContainer]);

  const renderAmountInput = useMemo(() => {
    return (
      <AmountInput
        onChangeText={onAmountChange}
        initialValue={amount}
        isDecimal={isDecimal}
        currency={selectedCurrency ?? undefined}
        maxValue={
          isValidationModeCard
            ? consumptionType === 'INCOMING'
              ? limit.totalDailyIncomingRemainingLimit
              : limit.totalDailyOutgoingRemainingLimit
            : maxValue
        }
      />
    );
  }, [amount, onAmountChange, isDecimal, selectedCurrency, consumptionType, limit, isValidationModeCard, maxValue]);

  const renderAmountLabel = useMemo(() => {
    if (lableType !== LABEL_TYPE.BALANCE) return null;
    return (
      <View style={style.amountLabelContainer}>
        <SubTitle
          label={{
            key: 'neopFamilyWallet.Transfer.Label',
          }}
        />
        <AmountLabel
          amount={availableBalance}
          amountSize="S"
          currencySize="S"
          decimalSize="XS"
          textColor={style.amountLabelTextColor}
        />
      </View>
    );
  }, [availableBalance, lableType]);

  const renderLimitLabel = useMemo(() => {
    if (lableType !== LABEL_TYPE.LIMIT) return null;


    return (
      <View style={style.amountBalanceContainer}>
        <Text
          label={{ key: 'neopLocal.Transfer.Hint1' }}
          textSize="S"
          color={AppStylesV2.content_paragraph}
        />
        <AmountLabel
          amount={ limit?.remainingLimit ??0}
          amountSize="S"
          currencySize="S"
          decimalSize="XS"
          textColor={AppStylesV2.content_paragraph}
        />

        <Text
          label={{ key: 'neopLocal.Transfer.Hint2' }}
          textSize="S"
          color={AppStylesV2.content_paragraph}
        />

        <AmountLabel
          amount={limit?.maximumBalance??0}
          amountSize="S"
          currencySize="S"
          decimalSize="XS"
          textColor={AppStylesV2.content_paragraph}
        />
      </View>
    );
  }, [limit, lableType, AppStylesV2]);

  const isKeyboardVisible = useKeyboardVisible();

  const combinedFooterProps: IScreenFooterProps = useMemo(() => {
    return {
      inKeyboardAvoidingView: true,
      ...footerProps,
      style: isKeyboardVisible ? style.footerCompact : footerProps?.style,
      bottomChildren: renderSuggestedAmounts,
      // CARD mode (original enterAmount) only ever rendered a button when buttonProps
      // was supplied. TRANSFER mode (original transferAmount) always rendered one,
      // regardless of buttonProps - most of its callers never pass any.
      primaryButton: (isValidationModeCard && !buttonProps)
        ? undefined
        : {
            ...buttonProps,
            label: isValidationModeCard
              ? buttonProps!.label!
              : buttonProps?.label ?? { key: 'General.Next' },
            onPress: validateAndSubmit,
            amount:
              !isValidationModeCard && SAR_CURRENCIES.includes(selectedCurrency ?? '')
                ? {
                    value: parseFloat(amount),
                    currency: selectedCurrency || undefined,
                    skipBalanceCheck,
                    hideAmount: !showAmountWithButton,
                  }
                : undefined,
            disabled:
              buttonProps?.disabled ||
              (isValidationModeCard
                ? validateAmountOnSubmit && isAmountInvalid
                : amount === ''),
          },
    };
  }, [
    footerProps,
    buttonProps,
    isValidationModeCard,
    validateAndSubmit,
    renderSuggestedAmounts,
    selectedCurrency,
    amount,
    skipBalanceCheck,
    showAmountWithButton,
    validateAmountOnSubmit,
    isAmountInvalid,
    style.footerCompact,
    isKeyboardVisible,
  ]);
  return (
    <ScreenWithScroll
      headerProps={headerProps}
      searchProps={searchProps}
      filterProps={filterProps}
      footerProps={combinedFooterProps}
      enableKeyboardAvoidance={enableKeyboardAvoidance}
      {...screenStyle}>

      <View style={style.container}>
        {renderCurrencyTabs}
        {renderAmountInput}
        {renderAmountLabel}
        {renderLimitLabel}
        {isValidationModeCard && consumptionType && (
          <LimitConsumptionView type={consumptionType} />
        )}
        {children && <View style={style.childrenContainer}>{children}</View>}

      </View>

    </ScreenWithScroll>
  );
};

export default React.memo(ScreenWithEnterAmount);
