import React, {
  useRef,
  useMemo,
  forwardRef,
  useState,
  useCallback,
  useEffect,
} from 'react';
import {View, StyleProp, ViewStyle, ScrollView} from 'react-native';
import ViewAtom from 'src/v2/components/atoms/view';
import Screen, {IScreenProps} from '../screen';
import {IButtonProps} from 'src/v2/components/atoms/button';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import EnterAmountKeyboard, {
  IEnterAmountKeyboardRef,
} from 'src/v2/components/organisms/enterAmountKeyboard';
import useController from './controller';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import Text from 'src/v2/components/atoms/text';
import ChoiceBar, {
  IChoiceChipProps,
} from 'src/v2/components/organisms/choiceBar';
import {useTheme} from 'src/Theme/useTheme';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

const SAR_CURRENCIES = ['sar', 'SAR', 'ريال', '﷼'];
export interface ICurrencyOption {
  code: string;
  label: string;
  selected?: boolean;
}

export interface IScreenWithTransferAmountProps extends IScreenProps {
  initialAmount?: string;
  buttonProps?: IButtonProps;
  consumptionType?: 'INCOMING' | 'OUTGOING';
  onSubmit?: (amount: number) => void;
  suggestedAmounts?: Array<string | number>;
  withDot?: boolean;
  maxLength?: number;
  screenStyle?: {
    style?: StyleProp<ViewStyle>;
    contentStyle?: StyleProp<ViewStyle>;
  };
  showSoftKeyboard?: boolean;
  currencies?: string[];
  onCurrencyChange?: (currency: string) => void;
  children?: React.ReactNode;
  lableType: 'BALANCE' | 'LIMIT' | 'NONE';
  skipBalanceCheck?: boolean;
  skipValidation?: boolean;
  transactionRequestTypeId?: string;
}

export interface ScreenWithTransferAmountRef extends IEnterAmountKeyboardRef {}

const ScreenWithTransferAmount = forwardRef<
  ScreenWithTransferAmountRef,
  IScreenWithTransferAmountProps
>((props, ref) => {
  const {
    headerProps = {
      headerLabel: {key: 'IntTransfer.Header'},
      closeIndicator: 'POP' as const,
    },
    searchProps,
    filterProps,
    footerProps,
    initialAmount = '',
    consumptionType,
    buttonProps,
    suggestedAmounts,
    withDot = true,
    maxLength = 10,
    screenStyle,
    onSubmit,
    showSoftKeyboard = true,
    currencies = [],
    onCurrencyChange,
    lableType = 'NONE',
    children,
    skipBalanceCheck,
    skipValidation,
    transactionRequestTypeId,
  } = props;

  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const keyboardRef = useRef<IEnterAmountKeyboardRef>(null);
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>(
    currencies?.[0]
  );

  // Update selectedCurrency when currencies become available
  useEffect(() => {
    if (currencies?.length > 0 && !selectedCurrency) {
      setSelectedCurrency(currencies[0]);
    }
  }, [currencies]);

  const {amount, onAmountChange, availableBalance, limit, validateAndSubmit} =
    useController({
      initialAmount,
      consumptionType,
      onSubmit,
      skipValidation,
      transactionRequestTypeId,
    });

  // Forward ref to keyboard
  React.useImperativeHandle(ref, () => ({
    clear: () => keyboardRef.current?.clear(),
    setValue: (value: string) => keyboardRef.current?.setValue(value),
    getValue: () => keyboardRef.current?.getValue() || '',
  }));

  const handleCurrencyChange = useCallback(
    (currency: string) => {
      // Reset amount when switching currency to match legacy behavior
      keyboardRef.current?.clear?.();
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
        width:
          (getScreenWidth() - AppStylesV2.page_padding * 3) / currencies.length,
      },
    }));
  }, [currencies]);

  const renderCurrencyTabs = useMemo(() => {
    if (currencies.length === 0 || !selectedCurrency) return null;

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

  const _footerProps: IScreenFooterProps = useMemo(
    () => ({
      ...footerProps,
      primaryButton: {
        ...buttonProps,
        label: {key: 'General.Next'},
        onPress: validateAndSubmit,
        amount: SAR_CURRENCIES.includes(selectedCurrency ?? '')
          ? {
              value: parseFloat(amount),
              currency: selectedCurrency || undefined,
              skipBalanceCheck,
            }
          : undefined,
        disabled: amount === '',
      },
    }),

    [footerProps, buttonProps, validateAndSubmit, amount]
  );
  return (
    <Screen
      headerProps={headerProps}
      searchProps={searchProps}
      filterProps={filterProps}
      footerProps={_footerProps}
      {...screenStyle}>
      <View style={style.container}>
        {currencies.length > 0 && renderCurrencyTabs}
        <ViewAtom style={style.amountDisplayContainer}>
          <AmountLabel
            amount={amount || '0'}
            amountSize="XXXXXXXXL"
            currencySize="XXXXXL"
            decimalSize="XL"
            enableInputMode={true}
            currency={selectedCurrency ?? undefined}
          />
        </ViewAtom>
        {lableType === 'BALANCE' && (
          <ViewAtom style={style.amountBalanceContainer}>
            <Text
              label={{key: 'neopRemitt.TransAm.Label'}}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <AmountLabel
              amount={availableBalance}
              amountSize="S"
              currencySize="S"
              decimalSize="XS"
              textColor={AppStylesV2.content_paragraph}
            />
          </ViewAtom>
        )}

        {lableType === 'LIMIT' && (
          <ViewAtom style={style.amountBalanceContainer}>
            <Text
              label={{key: 'neopLocal.Transfer.Hint1'}}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <AmountLabel
              amount={limit.totalMonthlyOutgoingConsumption}
              amountSize="S"
              currencySize="S"
              decimalSize="XS"
              textColor={AppStylesV2.content_paragraph}
            />

            <Text
              label={{key: 'neopLocal.Transfer.Hint2'}}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />

            <AmountLabel
              amount={limit.totalMonthlyOutgoingRemainingLimit}
              amountSize="S"
              currencySize="S"
              decimalSize="XS"
              textColor={AppStylesV2.content_paragraph}
            />
          </ViewAtom>
        )}
      </View>
      {showSoftKeyboard && (
        <ScrollView
          style={style.keyboardContainer}
          contentContainerStyle={style.keyboardContentContainer}
          showsVerticalScrollIndicator={false}>
          <View style={style.keyboardChildrenContainer}>{children}</View>
          <EnterAmountKeyboard
            ref={keyboardRef}
            onTextChange={onAmountChange}
            initialValue={amount}
            suggestedAmounts={suggestedAmounts}
            withDot={withDot}
            maxLength={maxLength}
            showSuggestedAmounts={true}
            showSoftKeyboard={showSoftKeyboard}
          />
        </ScrollView>
      )}
    </Screen>
  );
});

export default React.memo(ScreenWithTransferAmount);
