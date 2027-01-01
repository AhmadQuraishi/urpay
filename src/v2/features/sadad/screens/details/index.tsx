import React from 'react';
import {ScrollView, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Avatar from 'src/v2/components/atoms/avatar';
import Button from 'src/v2/components/atoms/button';
import Text from 'src/v2/components/atoms/text';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import DeleteModal from './components/deleteModal';
import BillCard from 'src/v2/features/sadad/components/billCard';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useStyle} from 'src/Theme/useStyle';

import styles from './styles';
import {useBillDetailsController} from './useController';
import SadadUtils from '../../util';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import CardDetailsWithTransactions from 'src/v2/components/organisms/cardDetailsWithTransactions';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadBillDetails'
>;

const SadadBillDetails: React.FC<Props> = () => {
  const style = useStyle(styles);

  const {
    loading,
    bill,
    isBottomHidden,
    withEditButton,
    withScheduleBtn,
    onPressEdit,
    onPressSchedule,
    onPressDelete,
    setLoading,
    CTA,
    status,
    statusColor,
    deleteRef,
  } = useBillDetailsController();

  const {billId, billerId, alias, billerNameEn, billerNameAr, billAmount} =
    bill;

  return (
    <ScreenWithScroll
      screenLoader={loading}
      headerProps={{
        headerLabel: {key: 'neoC&P.BillDDP.Title1'},
        closeIndicator: 'POP',
      }}>
      <View style={{alignItems: 'center'}}>
        <Avatar size={'mediumI'} imageName={SadadUtils.GetBillIcon(billerId)} />
        <PageSpace />
        <Text
          textSize={'XL'}
          weight={'bold'}
          label={SadadUtils.GetBillName({alias, billerNameAr, billerNameEn})}
          align="center"
        />
        {!isNaN(parseFloat(billAmount as string)) && (
          <AmountLabel
            amountSize={'XXL'}
            currencySize={'XXL'}
            decimalSize={'XXL'}
            amount={billAmount!}
          />
        )}
        <Text textSize={'S'} color={statusColor} label={status!} />
      </View>
      <ScrollView
        horizontal
        bounces={false}
        contentContainerStyle={style.ctaContainer}>
        <Button
          key={'pay'}
          disabled={isBottomHidden}
          iconName={'paymentNav'}
          type={isBottomHidden ? 'primary_disabled' : 'primary_default'}
          label={{key: CTA.label}}
          onPress={CTA.action}
          appearance={'button_medium'}
        />
        <Button
          key={'edit'}
          iconName={'EditPenII'}
          type={'secondary_default'}
          label={{key: 'Edit.Tab'}}
          appearance={'button_medium'}
          disabled={!withEditButton}
          onPress={onPressEdit}
        />
        {withScheduleBtn && (
          <Button
            key={'schedule'}
            iconName={'CalendarIII'}
            type={'secondary_default'}
            label={{key: 'Schedule.Tab'}}
            appearance={'button_medium'}
            disabled={!withEditButton}
            onPress={onPressSchedule}
          />
        )}
        <Button
          key={'delete'}
          iconName={'DeleteII'}
          type={'negative_state'}
          label={{key: 'Delete.Tab'}}
          appearance={'button_medium'}
          disabled={!withEditButton}
          onPress={onPressDelete}
        />
      </ScrollView>
      <BillCard bill={bill} withName={false} />
      <PageSpace />
      <CardDetailsWithTransactions
        limit={3}
        headerProps={{label: {key: 'neoC&P.BillDDP.Section1'}}}
        navigationConfig={{
          hideBanner: true,
          params: {
            billerId,
            billingAccount: bill.billingAccount,
            billNumber: bill.billNumber,
          },
        }}
      />
      <DeleteModal
        setLoading={setLoading}
        modalRef={deleteRef}
        billId={billId}
      />
    </ScreenWithScroll>
  );
};

export default SadadBillDetails;
