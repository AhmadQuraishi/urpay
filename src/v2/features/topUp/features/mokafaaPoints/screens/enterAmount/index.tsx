import React, { useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import Screen from 'src/v2/components/templates/screens/screen';
import View from 'src/v2/components/atoms/view';
import Button from 'src/v2/components/atoms/button';
import { BUTTON_APPEARANCE, BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import PointsSwitcher from 'src/v2/components/molecules/pointsSwitcher';
import SuggestedAmounts from 'src/v2/components/molecules/suggestedAmounts';
import Text from 'src/v2/components/atoms/text';
import { t } from 'i18next';
import useController from './controller';
import styles from './styles';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';

const MokafaaPointsAmount: React.FC = () => {
  const style = useStyle(styles);

  const {
    amount,
    points,
    isFetchingBalance,
    minAmount,
    suggestedAmounts,
    conversionRate,
    balance,
    onPointsChange,
    onAmountChange,
    onInputModeChange,
    handleSuggestedAmountSelect,
    validateAndNavigate,
    inputMode
  } = useController();



  const exchangeableAmount = useMemo(() => {
    return (balance / conversionRate).toFixed(2);
  }, [balance, conversionRate]);

  const renderDescriptionText = useMemo(() => {
    return (
      <View style={style.descriptionContainer}>
        <Text
          label={{ key: 'neopC&P.Cardlimit.Hint', interpolationMap: { value: balance.toLocaleString() } }}
          textSize="XXS"
          align="center"
          weight="regular"
          color={style.descriptionText}

        />
        <AmountLabel
          amount={exchangeableAmount}
          currency="SAR"
          amountSize="XXS"
          currencySize="XXS"
          decimalSize="XXS"
          textColor={style.descriptionText}
        />
      </View>
    );
  }, [balance, exchangeableAmount, style]);

  const renderPointsSwitcher = useMemo(() => {
    return (
      <PointsSwitcher
        initialPoints={points.toString()}
        initialAmount={amount.toString()}
        conversionRate={conversionRate}
        pointsLabel={t('AddMoney.TopUp3.Label1')}
        onPointsChange={onPointsChange}
        onAmountChange={onAmountChange}
        onInputModeChange={onInputModeChange}
        pointsBalance={balance}
        disabled={isFetchingBalance}
      />
    );
  }, [points, amount, conversionRate, onPointsChange, onAmountChange, onInputModeChange, balance, isFetchingBalance]);

  const renderSuggestedAmounts = useMemo(() => {
    return (
      inputMode === 'POINTS' &&<SuggestedAmounts
        style={style.suggestedAmountsContainer}
        onSelect={handleSuggestedAmountSelect}
        amounts={suggestedAmounts}
      />
    );
  }, [suggestedAmounts, handleSuggestedAmountSelect, style]);

  const renderButton = useMemo(() => {
    return (
      <Button
        type={BUTTON_TYPES.PRIMARY_DEFAULT}
        onPress={validateAndNavigate}
        label={{ key: 'General.Confirm' }}
        appearance={BUTTON_APPEARANCE.LARGE}
        loading={isFetchingBalance}
        style={style.button}
        disabled={ Number(points) > balance || Number(points) < 200}
      />
    );
  }, [validateAndNavigate, amount, minAmount, style, isFetchingBalance, points, balance]);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: { key: 'neoC&P.AmountM.Title1' },
        closeIndicator: 'BOTH' as const,
      }}
      enableKeyboardAvoidance={true}
      footerProps={{
        inKeyboardAvoidingView: true,
        children: (<View style={{ marginHorizontal: 16 }}>
          {renderButton}

          {renderSuggestedAmounts}
        </View>)

      }}>
      <View style={style.container}>
        {renderPointsSwitcher}
        {renderDescriptionText}
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(MokafaaPointsAmount);
