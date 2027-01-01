import React, { useCallback, useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import ProgressBar from 'src/v2/components/atoms/progressBar';
import Icon from 'src/v2/components/atoms/media/icon';
import ErrorView from 'src/v2/components/molecules/errorView';
import type { MilestonePreview } from '../../types';
import MilestoneRow from '../../components/milestoneRow';
import useController from './controller';
import styles from './styles';

const ProgressDetails = () => {
  const {
    service,
    milestoneRows,
    nextMilestone,
    progress,
    amount,
    headerLabel,
    makeTransfer,
    requiresNationalAddress,
    showDeadline,
    loading,
    refreshing,
    errorProps,
    refresh,
  } = useController();
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const renderMilestoneRow = useCallback(
    (row: MilestonePreview[], index: number) => (
      <MilestoneRow key={index} milestones={row} />
    ),
    []
  );
  const footer = useMemo(
    () => ({
      style: viewStyle.footer,
      required: { NationalAddress: requiresNationalAddress },
      primaryButton: {
        label: { key: 'MakeATransfer.Button' },
        onPress: makeTransfer,
      },
    }),
    [viewStyle.footer, makeTransfer, requiresNationalAddress]
  );

  return (
    <ScreenWithScroll
      screenLoader={loading}
      refreshable
      isRefresh={refreshing}
      onRefresh={refresh}
      style={viewStyle.content}
      footerProps={footer}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel,
        subTitleLabel: { key: 'neopVirtualMoney.Milestone.Description' },
      }}
    >
      {errorProps ? (
        <ErrorView {...errorProps} />
      ) : (
        service &&
        amount !== undefined && (
          <>
            <Card style={viewStyle.balance}>
              <Text
                label={{ key: 'neopVirtualMoney.Milestone.Section1' }}
                textSize="S"
                color={AppStylesV2.content_paragraph}
              />
              <AmountLabel
                amount={amount}
                amountSize="XXXL"
                currencySize="XXXL"
                decimalSize="XXL"
                enableInputMode
              />
              <View style={viewStyle.attempt}>
                {progress && (
                  <Text
                    label={{
                      key: 'neopVirtualMoney.Milestone.Hint1',
                      interpolationMap: {
                        value1: progress.current,
                        value2: progress.total,
                      },
                    }}
                    textSize="S"
                    style={viewStyle.attemptText}
                  />
                )}
                {showDeadline && (
                  <Text
                    label={{
                      key: 'neopVirtualMoney.Milestone.Hint2',
                      interpolationMap: { value: service.daysLeft },
                    }}
                    textSize="S"
                    color={AppStylesV2.content_action}
                  />
                )}
              </View>
              {progress && (
                <ProgressBar
                  percentage={progress.percentage}
                  fillColor={AppStylesV2.background_action}
                  height={6}
                />
              )}
            </Card>
            <Card style={viewStyle.milestones}>
              <Title
                label={{ key: 'neopVirtualMoney.Milestone.Section2' }}
                textSize="M"
              />
              {milestoneRows.map(renderMilestoneRow)}
            </Card>
            {showDeadline && nextMilestone && (
              <View style={viewStyle.hint}>
                <Icon
                  name="esimV2_lampLight"
                  width={20}
                  height={20}
                  fill={AppStylesV2.content_positive}
                />
                <Text
                  label={{
                    key: 'neopVirtualMoney.Milestone.Hint3',
                    interpolationMap: {
                      days: service.daysLeft,
                      value: nextMilestone.amount,
                    },
                  }}
                  textSize="S"
                  weight="medium"
                  lineHeight={16}
                  color={AppStylesV2.content_positive}
                  style={viewStyle.hintText}
                />
              </View>
            )}
          </>
        )
      )}
    </ScreenWithScroll>
  );
};

export default React.memo(ProgressDetails);
