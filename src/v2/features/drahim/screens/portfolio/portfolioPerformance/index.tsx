import React, { memo } from 'react';
import { I18nManager } from 'react-native';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Button from 'src/v2/components/atoms/button';
import ProgressBar from 'src/v2/components/atoms/progressBar';
import Tags from 'src/v2/components/atoms/tags';
import Icon from 'src/v2/components/atoms/media/icon';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import Badge from 'src/v2/features/drahim/components/badge';
import VerticalStepper from 'src/v2/features/drahim/components/verticalStepper';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import usePortfolioPerformanceController from './controller';
import styles from './styles';

const DrahimPortfolioPerformance: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const {
    portfolio,
    holdings,
    isLoading,
    withdrawalStatus,
    isAllocationExpanded,
    onToggleAllocation,
    onTopUp,
    onWithdraw,
  } = usePortfolioPerformanceController();

  if (isLoading) {
    return (
      <ScreenWithScroll
        headerProps={{ closeIndicator: 'POP' }}
        style={viewStyle.container}
      >
        <Card style={viewStyle.investmentCard}>
          <View skeleton style={viewStyle.skeletonInvestmentCard} />
        </Card>

        <View style={viewStyle.balanceRow}>
          <Card style={viewStyle.balanceCard}>
            <View skeleton style={viewStyle.skeletonBalanceCard} />
          </Card>
          <Card style={viewStyle.balanceCard}>
            <View skeleton style={viewStyle.skeletonBalanceCard} />
          </Card>
        </View>

        <Card style={viewStyle.allocationCard}>
          <View skeleton style={viewStyle.skeletonHoldingRow} />
          <View skeleton style={viewStyle.skeletonHoldingRow} />
          <View skeleton style={viewStyle.skeletonHoldingRow} />
        </Card>
      </ScreenWithScroll>
    );
  }

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: portfolio?.name ?? '',
      }}
      style={viewStyle.container}
    >
      <Card style={viewStyle.investmentCard}>
        <View style={viewStyle.investmentTop}>
          <View style={viewStyle.investmentInfo}>
            <Text label={portfolio?.name ?? ''} textSize="S" color={AppStylesV2.content_paragraph} />
            <AmountLabel
              amount={portfolio?.amount ?? 0}
              amountSize="XL"
              currencySize="M"
              decimalSize="S"
              style={I18nManager.isRTL ? { justifyContent: 'flex-end' } : undefined}
            />
          </View>
          {portfolio && (
            <Badge
              label={portfolio.riskLabel}
              iconName={portfolio.riskIconName}
              backgroundColor={AppStylesV2[portfolio.riskBackgroundKey]}
              contentColor={AppStylesV2[portfolio.riskContentKey]}
            />
          )}
        </View>

        <View style={viewStyle.actionsRow}>
          <Button
            style={viewStyle.actionButton}
            type="primary_default"
            appearance="button_medium"
            label={{key:"TopUp.Button"}}
            onPress={onTopUp}
          />
          {/* <Button
            style={viewStyle.actionButton}
            type="secondary_default"
            appearance="button_medium"
            label={{key:"Withdraw.Button"}}
            onPress={onWithdraw}
          /> */}
        </View>
      </Card>

      <View style={viewStyle.balanceRow}>
        <Card style={viewStyle.balanceCard}>
          <Text label={{key:"neopWallet&Vas.PortfDets.Label2"}} textSize="XS" color={AppStylesV2.content_paragraph} />
          <AmountLabel amount={portfolio?.cost ?? 0} amountSize="XL" currencySize="S" decimalSize="M"
            style={viewStyle.balanceCardAmount}/>
        </Card>
        <Card style={viewStyle.balanceCard}>
          <Text label={{key:"neopWallet&Vas.PortfDets.Label3"}} textSize="XS" color={AppStylesV2.content_paragraph} />
          <AmountLabel
            amount={portfolio?.totalGainLoss ?? 0}
            amountSize="XL"
            currencySize="S"
            decimalSize="M"
            textColor={(portfolio?.totalGainLoss ?? 0) < 0 ? AppStylesV2.content_negative : undefined}
            style={viewStyle.balanceCardAmount}
          />
        </Card>
      </View>

      <Card style={viewStyle.allocationCard}>
        <TouchableOpacity style={viewStyle.allocationHeader} onPress={onToggleAllocation}>
          <Title label={{key:"neopWallet&Vas.PortfDets.Section"}} textSize="M" weight="medium" />
          <Icon
            name={isAllocationExpanded ? 'UpArrow' : 'DownArrow'}
            width={20}
            height={20}
            fill={AppStylesV2.content_body}
          />
        </TouchableOpacity>

        {isAllocationExpanded &&
          holdings.map((holding, index) => (
            <React.Fragment key={holding.id}>
              <View style={viewStyle.holdingRow}>
                <View style={viewStyle.holdingHeaderRow}>
                  <View style={viewStyle.holdingInfo}>
                    <Text label={holding.name} textSize="S" weight="medium" />
                    <Text label={holding.category} textSize="XS" color={AppStylesV2.content_paragraph} />
                  </View>
                  <Tags
                    type="DARK"
                    label={`${holding.percentage}%`}
                    size="XS"
                    style={{ backgroundColor: holding.colorHex ?? AppStylesV2.neutrals_1000 }}
                  />
                </View>

                <View style={viewStyle.holdingStatsRow}>
                  <View style={viewStyle.assetValueRow}>
                    <Text label={{ key: 'neopWallet&Vas.PortfDets.Label5' }} textSize="XS" color={AppStylesV2.content_paragraph} />
                    <AmountLabel amount={holding.assetValue} amountSize="S" currencySize="XS" decimalSize="XS" />
                  </View>
                  <Text
                    label={{ key: 'neopWallet&Vas.PortfDets.Label6', interpolationMap: { value: holding.units } }}
                    textSize="XS"
                    color={AppStylesV2.content_paragraph}
                  />
                </View>

                <ProgressBar
                  percentage={holding.percentage}
                  fillColor={holding.colorHex ?? AppStylesV2.content_accent}
                  trackColor={AppStylesV2.border_default}
                />
              </View>
              {index < holdings.length - 1 && <View style={viewStyle.holdingDivider} />}
            </React.Fragment>
          ))}
      </Card>

      {withdrawalStatus && (
        <Card style={viewStyle.statusCard}>
          <Title label={{ key: 'neopWallet&Vas.ReqStat.Section' }} textSize="M" weight="medium" />

          <VerticalStepper steps={withdrawalStatus.steps} activeStepIndex={withdrawalStatus.activeStepIndex} />

          <Disclaimer
            showCloseButton={false}
            message={{key:"neopWallet&Vas.Withdraw.Hint2"}}
          />
        </Card>
      )}
    </ScreenWithScroll>
  );
};

export default memo(DrahimPortfolioPerformance);
