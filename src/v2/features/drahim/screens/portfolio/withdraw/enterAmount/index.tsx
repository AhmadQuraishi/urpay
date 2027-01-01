import React, { memo, useMemo } from 'react';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {
  VALIDATION_MODE,
  LABEL_TYPE,
} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import View from 'src/v2/components/atoms/view';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import SubTitle from 'src/v2/components/atoms/subTitle';
import AvatarView from 'src/v2/components/atoms/avatar';
import CellView from 'src/v2/components/molecules/cellView';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import useWithdrawAmountController from './controller';
import { DRAHIM_WITHDRAWAL_TYPE } from '../../../../api/constants';
import styles from './styles';





const WITHDRAWAL_TABS = [
  { label: {key:"PartialWithdrawal.Button"}, payload: DRAHIM_WITHDRAWAL_TYPE.PARTIAL },
  { label:{key:"FullWithdrawal.Button"} , payload: DRAHIM_WITHDRAWAL_TYPE.FULL },
];



const DrahimWithdrawAmount: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const {
    portfolioName,
    availableBalance,
    withdrawalType,
    suggestedAmounts,
    onWithdrawalTypeChange,
    onNext,
  } = useWithdrawAmountController();

  const initialAmount = useMemo(
    () => (withdrawalType === DRAHIM_WITHDRAWAL_TYPE.FULL ? String(availableBalance) : ''),
    [withdrawalType, availableBalance]
  );

  return (
    <ScreenWithEnterAmount
      key={withdrawalType}
      validationMode={VALIDATION_MODE.TRANSFER}
      lableType={LABEL_TYPE.NONE}
      skipValidation
      initialAmount={initialAmount}
      suggestedAmounts={suggestedAmounts}
      disabled={withdrawalType === DRAHIM_WITHDRAWAL_TYPE.FULL}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key:"neopWallet&Vas.Withdraw.Header"},
        subTitleLabel: {key:"neopWallet&Vas.Withdraw.Description"},
      }}
      footerProps={{
        children: (
          <View style={viewStyle.disclaimerWrapper}>
            <Disclaimer
              type="info"
              showCloseButton={false}
              message={{ key: 'neopWallet&Vas.Withdraw.Hint2' }}
            />
          </View>
        ),
      }}
      onSubmit={onNext}
    >
      {/* TEMP: commented out per explicit request — flagged as not ready yet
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
      */}

      <ChoiceBar
        variant="segment"
        chipsList={WITHDRAWAL_TABS}
        initialIndex={withdrawalType === DRAHIM_WITHDRAWAL_TYPE.FULL ? 1 : 0}
        onPress={onWithdrawalTypeChange}
      />

      <View style={viewStyle.balanceLabelContainer}>
        <SubTitle label={{ key: 'cards.availableBalance' }} />
        <AmountLabel
          amount={availableBalance}
          amountSize="S"
          currencySize="S"
          decimalSize="XS"
          textColor={viewStyle.balanceLabelTextColor}
        />
      </View>

      {/* TEMP: commented out per explicit request — flagged as not ready yet
      <Text
        label={{ key: 'neopWallet&Vas.Withdraw.Hint1' }}
        textSize="XS"
        color={AppStylesV2.content_accent}
      />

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
      */}
    </ScreenWithEnterAmount>
  );
};

export default memo(DrahimWithdrawAmount);
