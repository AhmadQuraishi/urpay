import React, { memo } from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import AvatarView from 'src/v2/components/atoms/avatar';
import AmountInput from 'src/v2/components/molecules/amountInput';
import CellView from 'src/v2/components/molecules/cellView';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import useWithdrawAmountController, { WithdrawalType } from './controller';
import styles from './styles';

const WITHDRAWAL_TABS = [
  { label: {key:"PartialWithdrawal.Button"}, payload: 'PARTIAL' as WithdrawalType },
  { label:{key:"FullWithdrawal.Button"} , payload: 'FULL' as WithdrawalType },
];

const DrahimWithdrawAmount: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const {
    portfolioName,
    availableBalance,
    withdrawalType,
    amount,
    onWithdrawalTypeChange,
    onAmountChange,
    onNext,
  } = useWithdrawAmountController();

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key:"neopWallet&Vas.Withdraw.Header"},
        subTitleLabel: {key:"neopWallet&Vas.Withdraw.Description"},
      }}
      footerProps={{
        primaryButton: {
          label: 'Next',
          onPress: onNext,
          disabled: !amount,
        },
      }}
      style={viewStyle.container}
    >
      <Card style={viewStyle.portfolioCard}>
        <View style={viewStyle.portfolioRow}>
          <AvatarView
            iconName="Investment"
            size="small"
            backgroundColor={AppStylesV2.background_light_accent}
            fill={AppStylesV2.content_accent}
          />
          <View style={viewStyle.portfolioInfo}>
            <Text label={portfolioName} textSize="S" weight="medium" />
            <Text label="Portfolio" textSize="XS" color={AppStylesV2.content_paragraph} />
          </View>
        </View>
        <View style={viewStyle.balanceInfo}>
          <AmountLabel amount={availableBalance} amountSize="S" currencySize="S" decimalSize="XS" />
          <Text label="Available Balance" textSize="XS" color={AppStylesV2.content_paragraph} />
        </View>
      </Card>

      <ChoiceBar
        variant="segment"
        chipsList={WITHDRAWAL_TABS}
        initialIndex={withdrawalType === 'FULL' ? 1 : 0}
        onPress={onWithdrawalTypeChange}
      />

      <Card style={viewStyle.amountCard}>
        <Text label="Enter Amount" textSize="S" />
        <AmountInput
          onChangeText={onAmountChange}
          initialValue={amount}
          disabled={withdrawalType === 'FULL'}
        />
        <Text
          label={{ key: 'neopWallet&Vas.Withdraw.Hint1' }}
          textSize="XS"
          color={AppStylesV2.content_accent}
        />
      </Card>

      <Card style={viewStyle.transferCard}>
        <Title label={{ key: 'neopWallet&Vas.Withdraw.Section' }} textSize="M" weight="medium" />
        <CellView
          id="current-account"
          avatar={{ iconName: 'Investment', backgroundColor: AppStylesV2.background_light_accent }}
          title="Current Account"
          subtitle="**** 9382"
        />
      </Card>

      <Disclaimer
        type="INFO"
        showCloseButton={false}
        message="Investment withdrawals may take 1–8 business days to process. The final amount you receive may vary due to market fluctuations."
      />
    </ScreenWithScroll>
  );
};

export default memo(DrahimWithdrawAmount);
