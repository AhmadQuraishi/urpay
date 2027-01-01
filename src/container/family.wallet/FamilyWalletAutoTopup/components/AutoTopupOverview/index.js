// @flow

import {StackActions, useNavigation, useRoute} from '@react-navigation/core';
import type {FamilyWalletAutoTopupContext} from '../../types';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../../../../components/PageContainer';
import {AppHeader} from '../../../../../components/AppHeaderV2';
import {Dimensions, StyleSheet, View} from 'react-native';
import {Util} from '../../../../../util';
import Text from '../../../../../components/TextV2';
import Button from '../../../../../components/ButtonV2';
import {useTopupDelete} from '../../../../parentControlDashboard/autoTopup/hooks/useTopupDelete';
import {PageSpace} from '../../../../../components/PageSpace/pageSpace';
import moment from 'moment';
import {Switcher} from '../../../../../components/InputFieldsV2';
import {AutoTopupActionModal} from './components/AutoTopupActionModal';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {SetToast} from 'urpay/redux/redux.actions';
import {ContentRow} from '../../../../../components/ContentRow';
import {frequencyMapping, timeSlotMapping} from '../../mapping';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {AmountCurrency} from '../../../../../components/AmountCurrency';

type Props = {
  onStatusChange?: (value: boolean) => Promise<void> | void,
  onButtonPress: (
    value: FamilyWalletAutoTopupContext['buttonPressed']
  ) => Promise<void> | void,
};

export const AutoTopupOverview = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const route = useRoute();
  const {checkFamily} = useCheckFamily();
  const {deleteAutoTopup, deleteAutoTopupLoading} = useTopupDelete();
  const dispatch = useDispatch();
  const state =
    React.useContext<FamilyWalletAutoTopupContext>(MultiStepFlowContext);

  const {
    submitting,
    setSubmitting,
    setActiveStep,
    schedule,
    setSchedule,
    topupsData,
    setButtonPressed,
    activeStep,
    autoTopupMonthDays,
    setAmount,
  } = state;

  const {frequency, recurringDay} = schedule;

  const deleteModalRef = React.useRef<SliderRefProps>(null);

  const openDeleteModal = () => deleteModalRef.current?.open();
  const closeDeleteModal = () => deleteModalRef.current?.close();

  const leftIcon = React.useMemo(
    () => ({
      icon: 'ArrowLeft',
      action: navigation.goBack,
      size: 16,
    }),
    [navigation]
  );

  const onDeleteAutoTopup = async () => {
    setSubmitting(true);
    const response = await deleteAutoTopup({id: topupsData?.id});
    if (response) {
      await checkFamily();
      dispatch(SetToast(t('FamilyWDelete.SuccessMsg'), 'success'));
      closeDeleteModal();
      navigation.dispatch(StackActions.pop(2));
    }
    setSubmitting(false);
  };

  const resetToDefaultTopup = () => {
    setAmount(topupsData?.amount?.value?.toFixed(2) || '');
    setSchedule((item) => ({
      ...item,
      time: timeSlotMapping[topupsData?.timeSlot],
      frequency: frequencyMapping[topupsData?.frequency],
      recurringDate:
        topupsData?.frequency === 'MONTHLY'
          ? topupsData?.day?.toString() || ''
          : '',
      recurringDay:
        topupsData?.frequency === 'WEEKLY'
          ? topupsData?.day?.toString() || ''
          : '',
    }));
  };

  const isTopupActive = React.useMemo(
    () => topupsData?.status === 'ACTIVE',
    [topupsData?.status]
  );

  return (
    <PageContainer
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        leftIcon={leftIcon}
        headerText={t('FamilyW.Edit.Header')}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />

      <View style={styles.subContainer}>
        <View style={styles.box}>
          <ContentRow
            index={0}
            title={t('FamilyW.Edit.Label1')}
            showDivider
            buttonAction={() => {
              props.onButtonPress('MONEY');
              resetToDefaultTopup();
            }}
            subTitle={
              <View style={{alignItems: 'flex-start'}}>
                <AmountCurrency
                  index={0}
                  currency={t('general.sar')}
                  amount={topupsData?.amount?.value}
                  amountColor={
                    !topupsData?.amount?.value
                      ? AppStylesV2.content_paragraph
                      : AppStylesV2.content_heading
                  }
                  currencyColor={
                    !topupsData?.amount?.value
                      ? AppStylesV2.content_paragraph
                      : AppStylesV2.content_heading
                  }
                  amountSize={16}
                  currencySize={16}
                  style={{height: 22}}
                />
              </View>
            }
          />

          <ContentRow
            index={1}
            title={t('FamilyW.Edit.Label2')}
            buttonAction={() => {
              props.onButtonPress('FREQUENCY');
              resetToDefaultTopup();
            }}
            showDivider
            subTitle={
              Util.Constants.AUTO_TOPUP_FREQUENCY.find(
                (item) => item.value === frequencyMapping[topupsData?.frequency]
              )?.label
            }
          />

          {topupsData?.day ? (
            topupsData?.frequency === 'WEEKLY' ? (
              <ContentRow
                index={2}
                title={t('FamilyW.Dura2.Label2')}
                buttonAction={() => {
                  props.onButtonPress('RECURRING_DAY');
                  resetToDefaultTopup();
                }}
                showDivider
                subTitle={
                  Util.Constants.AUTO_TOPUP_WEEK_DAYS.find(
                    (item) => item.value === topupsData?.day?.toString()
                  )?.label
                }
              />
            ) : topupsData?.frequency === 'MONTHLY' ? (
              <ContentRow
                index={3}
                title={t('FamilyW.Dura2.Label2')}
                buttonAction={() => {
                  props.onButtonPress('RECURRING_DATE');
                  resetToDefaultTopup();
                }}
                showDivider
                subTitle={
                  autoTopupMonthDays.find(
                    (item) => item.value === topupsData?.day?.toString()
                  )?.label || ''
                }
              />
            ) : null
          ) : null}

          <ContentRow
            index={4}
            title={t('FamilyW.Edit.Label3')}
            buttonAction={() => {
              props.onButtonPress('TIME');
              resetToDefaultTopup();
            }}
            showDivider
            subTitle={
              Util.Constants.AUTO_TOPUP_TIME.find(
                (item) => item.value === timeSlotMapping[topupsData?.timeSlot]
              )?.label
            }
          />

          <ContentRow
            index={5}
            title={t('FamilyW.Edit.Label4')}
            showDivider
            hideButton
            subTitle={
              topupsData?.lastRunDateAndTime
                ? moment(topupsData.lastRunDateAndTime)
                    .locale("en")
                    .format('DD.MM.YYYY hh:mm A')
                : '-'
            }
          />

          <View style={styles.itemRow}>
            <View {...getTestId(`View.family`)}>
              <Text
                {...getTestId(`Text.family`)}
                size="12"
                color={AppStylesV2.content_paragraph}>
                {t('FamilyW.Edit.Label5')}
              </Text>
              <PageSpace size={4} />
              <Text
                {...getTestId(`Text.Enabled.Toggle`)}
                size="16"
                color={
                  isTopupActive
                    ? AppStylesV2.content_positive
                    : AppStylesV2.content_negative
                }>
                {t(isTopupActive ? 'Enabled.Toggle' : 'Disabled.Toggle')}
              </Text>
            </View>
            <View />
            <Switcher
              name="toggle"
              enableValue={true}
              value={isTopupActive}
              onChange={() => props.onStatusChange?.(!isTopupActive)}
            />
          </View>
        </View>
        <View style={styles.bottomContainer}>
          <Button
            label={t('DeleteAutoTopup.Button')}
            action={openDeleteModal}
            disabled={submitting || deleteAutoTopupLoading}
            loading={submitting || deleteAutoTopupLoading}
          />
        </View>
      </View>
      <AutoTopupActionModal
        onSecondaryButtonPress={onDeleteAutoTopup}
        ref={deleteModalRef}
        disablePrimaryButton={deleteAutoTopupLoading || submitting}
        disableSecondaryButton={deleteAutoTopupLoading || submitting}
        title={t('FamilyW.Delete.Title')}
        subTitle={t('FamilyW.Delete.Des')}
        primaryButtonLabel={t('MaybeLater.Button')}
        secondaryButtonLabel={t('Delete.Button')}
      />
    </PageContainer>
  );
};
const style = (AppStylesV2) =>
  StyleSheet.create({
    divider: {
      width: '100%',
      height: 1,
      backgroundColor: AppStylesV2.content_heading,
      opacity: 0.1,
      marginTop: 12,
      marginBottom: 24,
    },
    itemRow: {
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
    },
    box: {
      backgroundColor: AppStylesV2.background_light,
      padding: 16,
      marginTop: 30,
      borderRadius: 16,
    },
    centerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowView: {flexDirection: 'row', marginTop: 32},
    listItem: {
      backgroundColor: AppStylesV2.background_light,
      padding: 10,
      flex: 1,
      marginHorizontal: 4,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
    },
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    statusContainer: {
      marginTop: 10,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 8,
      borderRadius: 14,
    },
    subContainer: {
      marginTop: 32,
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    center: {alignItems: 'center'},
    name: {marginTop: 10},
    listStyle: {backgroundColor: AppStylesV2.background_default},
    circle: {
      borderRadius: 42,
      width: 42,
      height: 42,
      backgroundColor: AppStylesV2.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
