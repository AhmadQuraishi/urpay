import React from 'react';
import {ScrollView, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Avatar from 'src/v2/components/atoms/avatar';
import Button from 'src/v2/components/atoms/button';
import Text from 'src/v2/components/atoms/text';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import BillCard from 'src/v2/features/sadad/components/billCard';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useStyle} from 'src/Theme/useStyle';

import styles from './styles';
import {useBillDetailsController} from './useController';
import SadadUtils from 'src/v2/features/sadad/util';
import {ScheduleCard} from 'src/v2/features/sadad/components/scheduleCard';
import {useTheme} from 'src/Theme/useTheme';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {SCHEDULE_FR} from 'src/v2/features/sadad/components/scheduleFields';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import Card from 'src/v2/components/atoms/card';
import DaysUntilNextPayment from 'src/v2/features/musand/components/scheduleDetailsPaymentState';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadBillScheduleDetails'
>;

const SadadBillScheduleDetails: React.FC<Props> = () => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const {
    transactionsData,
    paymentFrequency,
    isPaused,
    frequencyInfo,
    loading,
    bill,
    onPressEdit,
    onPauseResumeSchedule,
    onPressPauseResume,
    onPressCancel,
    onCancelScheduleBill,
    onViewTransactions,
    onPressReschedule,
    amount,
    isPartialPaymentAllowed,
    cancelRef,
    pauseRef,
    progress,
    scheduleStatus,
  } = useBillDetailsController();

  const {
    billerId,
    alias,
    billerNameEn,
    billerNameAr,
    billAmount,
    billingAccount,
    billNumber,
  } = bill;

  return (
    <ScreenWithScroll
      isRefresh={false}
      refreshable={false}
      screenLoader={loading}
      headerProps={{
        headerLabel: {key: 'neopSADAD.SchedDets.Header'},
        closeIndicator: 'BOTH',
      }}
      footerProps={
        ['CANCELLED', 'COMPLETED'].includes(scheduleStatus!)
          ? {
              primaryButton: {
                label: {key: 'ReSchedule.Button'},
                onPress: onPressReschedule,
              },
            }
          : undefined
      }>
      <View style={style.container}>
        <Card
          style={{
            paddingVertical: 24,
            paddingHorizontal: AppStylesV2.page_padding,
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              flex: 1,
            }}>
            <Avatar
              size={'small'}
              imageName={SadadUtils.GetBillIcon(billerId)}
              withBorder={false}
            />
            <View style={{flexGrow: 1, marginLeft: 8}}>
              <Text
                textSize={'S'}
                weight={'medium'}
                label={SadadUtils.GetBillName({
                  alias,
                  billerNameAr,
                  billerNameEn,
                })}
              />
              <Text
                color={AppStylesV2.content_paragraph}
                textSize={'XXS'}
                weight={'medium'}
                label={billNumber || billingAccount}
              />
            </View>
            <View>
              <Text
                align={'end'}
                color={AppStylesV2.content_paragraph}
                weight={'light'}
                textSize={'XXS'}
                label={{key: 'SadadN.ConfirmAdding.Title'}}
              />
              {!isNaN(parseFloat(billAmount as string)) && (
                <AmountLabel
                  amountSize={'S'}
                  currencySize={'S'}
                  decimalSize={'XXS'}
                  amount={billAmount!}
                />
              )}
            </View>
          </View>
          <View style={{opacity: progress.opacity}}>
            <DaysUntilNextPayment
              title={progress.title}
              subtitle={progress.subtitle}
              color={progress.color}
              daysLeft={progress.left}
              totalCycleDays={progress.total}
            />
          </View>
        </Card>
        {['ACTIVE', 'PAUSED'].includes(scheduleStatus!) && (
          <ScrollView
            horizontal
            bounces={false}
            contentContainerStyle={style.ctaContainer}>
            <Button
              disabled={paymentFrequency === SCHEDULE_FR.ONCE}
              iconName={isPaused ? 'Resume' : 'Pause'}
              type={'primary_default'}
              label={{key: isPaused ? 'Resume.Button' : 'Pause.Tab'}}
              appearance={'button_medium'}
              onPress={onPressPauseResume}
            />
            <Button
              iconName={'EditPenII'}
              type={'secondary_default'}
              label={{key: 'Edit.Tab'}}
              appearance={'button_medium'}
              onPress={onPressEdit}
            />
            <Button
              iconName={'CloseSquareIII'}
              type={'negative_state'}
              label={{key: 'Cancel.Button'}}
              appearance={'button_medium'}
              onPress={onPressCancel}
            />
          </ScrollView>
        )}
        <BillCard bill={bill} withName={false} />
        <ScheduleCard
          withEdit={false}
          withMaxField
          frequencyInfo={frequencyInfo}
          amount={String(amount)}
          allowPartialPayment={isPartialPaymentAllowed}
        />
        {!!transactionsData?.data?.length && (
          <CardDetails
            skeleton={transactionsData.loading}
            cellType={CellType.CELL_VIEW}
            data={transactionsData.data}
            header={{
              label: {key: 'neopSADAD.SchedDets.Section2'},
              onPress: onViewTransactions,
            }}
          />
        )}
      </View>
      <InfoModal
        ref={pauseRef}
        isOpen={false}
        titleLabel={{key: 'neoC&P.Pause.Title'}}
        messageLabel={{key: 'neoC&P.Pause.Description'}}
        icon={{
          name: 'MoneyPlus',
          color: AppStylesV2.content_accent,
          backgroundColor: AppStylesV2.background_light_accent,
        }}
        primaryButton={{
          type: 'primary_default',
          label: {key: 'PauseScheduling.Button'},
          action: onPauseResumeSchedule,
        }}
        secondaryButton={{
          type: 'secondary_default',
          label: {key: 'KeepScheduling.Button'},
          action: () => pauseRef.current?.close(),
        }}
      />
      <InfoModal
        ref={cancelRef}
        isOpen={false}
        titleLabel={{key: 'neoC&P.PayCan.Title1'}}
        messageLabel={{key: 'neoC&P.PayCan.Description1'}}
        icon={{
          name: 'DeleteII',
          color: AppStylesV2.background_negative,
          backgroundColor: AppStylesV2.background_light_negative,
        }}
        primaryButton={{
          type: 'negative_dark_state',
          label: {key: 'Cancel.Button'},
          action: onCancelScheduleBill,
        }}
        secondaryButton={{
          type: 'secondary_default',
          label: {key: 'NoThanks.Button'},
          action: () => cancelRef.current?.close(),
        }}
      />
    </ScreenWithScroll>
  );
};

export default SadadBillScheduleDetails;
