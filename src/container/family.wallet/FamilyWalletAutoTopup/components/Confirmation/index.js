// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';

import {StackActions, useNavigation, useRoute} from '@react-navigation/core';
import type {FamilyMemberType} from '../../../../../api/family.types';

import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from '../../../../../util';
import {Dimensions, StyleSheet, TouchableOpacity, View} from 'react-native';
import PageContainer from '../../../../../components/PageContainer';
import {AppHeader} from '../../../../../components/AppHeaderV2';
import Text from '../../../../../components/TextV2';
import Button from '../../../../../components/ButtonV2';
import _ from 'lodash';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import {SummeryPageWrapper} from '../../../../../components/summaryWrapper';
import Icon from '../../../../../components/IconsV2';
import {AmountCurrency} from '../../../../../components/AmountCurrency';
import {PageSpace} from '../../../../../components/PageSpace/pageSpace';
import {ListView} from '../../../../../components/ListView';
import {FamilyListItem} from './components/FamilyListItem';
import {EditTopupScheduleModal} from './components/EditTopupScheduleModal';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {useTopupDelete} from '../../../../parentControlDashboard/autoTopup/hooks/useTopupDelete';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {getScheduleDescription} from '../../../utils';

import {SetToast} from 'urpay/redux/redux.actions';
import {getFamilyMembers} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type ModalProps = {
  open: () => void,
  close: () => void,
} | null;

type Props = {
  onSubmit: () => void | Promise<void>,
};

const keyExtractor = (item: FamilyMemberType) => item.consumerId;

export const Confirmation = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const route = useRoute();
  const {deleteAutoTopup, deleteAutoTopupLoading} = useTopupDelete();
  const {checkFamily} = useCheckFamily();
  const familyDetails = useSelector(getFamilyMembers);
  const dispatch = useDispatch();
  const [selectedKid, setSelectedKid] = React.useState<FamilyMemberType | null>(
    null
  );
  const state =
    React.useContext<FamilyWalletAutoTopupContext>(MultiStepFlowContext);

  const ref = React.useRef<ModalProps>(null);
  const {
    submitting,
    setSubmitting,
    amount,
    currentKid,
    setActiveStep,
    activeStep,
    selectedKids,
    setSelectedKids,
    schedule,
    doesAutoTopupExist,
    buttonPressed,
    topupsData,
    autoTopupMonthDays,
  } = state;

  const {frequency, time, recurringDate, recurringDay} = schedule;

  const leftIcon = {
    icon: 'Back',
    action: () => setActiveStep(activeStep - 1),
    size: 34,
    fill: AppStylesV2.primary,
    padding: 2,
    style:
      i18n.language === 'ar' ? {transform: [{rotateY: '180deg'}]} : undefined,
  };

  const rightIcon = {
    icon: 'cancel',
    action: () => navigation.dispatch(StackActions.pop(1)),
  };

  const lineSeparatorStyle: ViewStyle = React.useMemo(
    () => ({
      width: doesAutoTopupExist
        ? widthPercentageToDP(72)
        : widthPercentageToDP(65),
      alignSelf: 'flex-end',
    }),
    [doesAutoTopupExist]
  );

  const data = React.useMemo(() => {
    if (!familyDetails) {
      return [{...currentKid, isSelected: true}];
    }
    if (doesAutoTopupExist) {
      return [{...currentKid, isSelected: true}];
    }

    return [
      {...currentKid, isSelected: true},
      ...familyDetails
        .filter(
          (item) =>
            item.consumerId !== currentKid?.consumerId &&
            item.status === 'ACTIVE'
        )
        .map((item) => ({
          ...item,
          isSelected: selectedKids.includes(item.consumerId),
        })),
    ];
  }, [currentKid, selectedKids, familyDetails, doesAutoTopupExist]);

  const onSelectKid = React.useCallback(
    async (value: FamilyMemberType) => {
      setSelectedKid(value);
      if (selectedKids.includes(value.consumerId)) {
        setSelectedKids(selectedKids.filter((i) => i !== value.consumerId));
      } else {
        if (!!value.wallets[0]?.autoTopupDetails) {
          openModal();
        } else {
          setSelectedKids([...selectedKids, value.consumerId]);
        }
      }
    },
    [selectedKids, setSelectedKids]
  );

  const renderItem = React.useCallback(
    ({
      item,
      index,
    }: {
      item: FamilyMemberType & {isSelected: boolean},
      index: number,
    }) => {
      const isCurrentKid = item.consumerId === currentKid?.consumerId;

      return (
        <>
          <FamilyListItem
            {...getTestId(
              'FamilyListItem.3cfbf4d6-b4f2-4898-bd3e-9cf0adf2b33e'
            )}
            index={index}
            item={item}
            isDisabled={doesAutoTopupExist ? false : isCurrentKid}
            isSelected={item?.isSelected}
            onSelect={onSelectKid}
          />
          {data.length === 1 ? (
            <View
              {...getTestId('View.5d2ac946-e405-4fb7-8212-45553fa27e36')}
              style={[
                {
                  borderBottomColor: AppStylesV2.border_default,
                  borderBottomWidth: 0.8,
                },
                lineSeparatorStyle,
              ]}
            />
          ) : null}
        </>
      );
    },
    [
      doesAutoTopupExist,
      lineSeparatorStyle,
      data.length,
      currentKid?.consumerId,
      onSelectKid,
    ]
  );

  const renderHeader = () => (
    <Text
      {...getTestId('Text.32e7effd-f4e4-4e59-9a5e-72521988d4ab')}
      size="24"
      weight="regular">
      {t('FamilyW.Confirmation.Section')}
    </Text>
  );

  const subTitle = React.useMemo(
    () => getScheduleDescription(schedule, autoTopupMonthDays),
    [schedule, autoTopupMonthDays]
  );

  const closeModal = () => ref.current?.close();
  const openModal = () => ref.current?.open();

  const onDeleteAutoTopup = async () => {
    if (selectedKid) {
      const res = await deleteAutoTopup({
        id: selectedKid.wallets[0].autoTopupDetails?.id,
      });
      if (res) {
        dispatch(SetToast(t('FamilyWUpdaTop.SuccessMsg'), 'success'));
        checkFamily();
        setSelectedKids([...selectedKids, selectedKid.consumerId]);
        closeModal();
      }
    }
  };

  if (!currentKid) {
    return null;
  }

  return (
    <PageContainer
      {...getTestId('PageContainer.3c9154e4-c428-43e2-bc32-91c6d32e5a77')}
      withPadding={false}
      withScroll={true}
      scrollViewProps={{bounces: false}}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      style={styles.container}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.392acefa-fc18-4ae2-981a-b425d811345d'
        )}
        isScrollable={false}
        bounces={false}>
        <View {...getTestId('View.fb789af2-d26c-4bfb-86ae-d5415cf12222')}>
          <AppHeader
            leftIcon={leftIcon}
            rightIcon={[rightIcon]}
            headerText={t('FamilyW.Confirmation.Header')}
            type="ACTION"
          />

          <PageSpace
            {...getTestId('PageSpace.ed14c299-18dd-43ad-acc4-2b1c88166e7b')}
            size={40}
          />

          <Text
            {...getTestId('Text.6aa331e2-d739-4934-a1bc-83f76977390f')}
            size="12"
            color={AppStylesV2.content_inverted}
            align="center"
            style={{opacity: 0.6}}>
            {t('FamilyW.AtoConfirmation.Title1')}
          </Text>

          <View
            {...getTestId('View.b53e385b-7673-4710-92e9-a7517fda716e')}
            style={[styles.contentRow, {alignItems: 'center'}]}>
            <AmountCurrency
              {...getTestId(
                'AmountCurrency.08c10c7c-df4f-43fb-a716-ed5e9adb90ea'
              )}
              currency={t('general.sar')}
              amount={Util.Functions.MoneyFormat(amount)}
              amountColor={AppStylesV2.content_inverted}
              currencyColor={AppStylesV2.content_inverted}
              amountSize="42"
              currencySize="34"
              withDecimal
              style={styles.amount}
            />

            {!doesAutoTopupExist ||
            (doesAutoTopupExist && buttonPressed === 'MONEY') ? (
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.b5928480-566d-4fb3-aa6b-7554921944c1'
                )}
                style={styles.circle}
                onPress={() =>
                  setActiveStep(doesAutoTopupExist ? activeStep - 1 : 0)
                }>
                <Icon
                  {...getTestId('Icon.1e8c9647-ca10-4e26-8184-322e0f1dffe9')}
                  name="Edit"
                  width={18}
                  height={18}
                  fill={AppStylesV2.content_inverted}
                />
              </TouchableOpacity>
            ) : null}
          </View>
          <PageSpace
            {...getTestId('PageSpace.689985a6-f0bc-4720-9433-71ac18e28a57')}
            size={40}
          />
          <View
            {...getTestId('View.d1588664-884b-4ba5-b0e4-0198e126484f')}
            style={styles.line}
          />

          <Text
            {...getTestId('Text.eb58d067-9186-4fad-8b3a-7298061f50f3')}
            size="12"
            color={AppStylesV2.content_inverted}
            align="center">
            {t('FamilyW.Confirmation.Title2')}
          </Text>

          <View
            {...getTestId('View.741bb0c4-6c13-46c7-b129-6a0e1f72853e')}
            style={styles.bottomContentRow}>
            <Text
              {...getTestId('Text.fd8e2ca9-7ed9-475b-bb99-b64f1296c2a6')}
              size="16"
              color={AppStylesV2.content_inverted}
              align="center">
              {subTitle}
            </Text>

            {!doesAutoTopupExist ||
            (doesAutoTopupExist && buttonPressed !== 'MONEY') ? (
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.9c2fa954-975b-4df5-8a8e-2db4f783e5de'
                )}
                style={styles.bottomCircle}
                onPress={() =>
                  setActiveStep(doesAutoTopupExist ? activeStep - 1 : 1)
                }>
                <Icon
                  {...getTestId('Icon.7bb2ed6a-4408-4739-85f9-2bdec15a8cf7')}
                  name="Edit"
                  width={18}
                  height={18}
                  fill={AppStylesV2.content_inverted}
                />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        <View
          {...getTestId('View.025d15fd-358b-4f5c-a45d-4f0061d55a46')}
          style={styles.contentSection}>
          <ListView
            {...getTestId('ListView.0c7ededd-ef38-4b69-9cb3-4af1fa3e51f1')}
            onLoadMore={() => Promise.resolve()}
            onRefresh={() => null}
            listStyle={styles.listStyle}
            renderComponent={renderItem}
            renderHeader={renderHeader}
            disableInlineRender
            listContainerStyle={{paddingBottom: 72}}
            data={data}
            extraData={JSON.stringify(data)}
            keyExtractor={keyExtractor}
            lineSeparatorStyle={lineSeparatorStyle}
          />

          <View
            {...getTestId('View.1e15d1b3-ca60-438d-9918-7f644ebe0b95')}
            style={styles.bottomContainer}>
            <Button
              label={t('Confirmation.Button')}
              action={props.onSubmit}
              disabled={submitting}
              loading={submitting}
            />
          </View>
        </View>
      </SummeryPageWrapper>

      {/*<Loader visible={isLoaderShowing} />*/}
      <EditTopupScheduleModal
        {...getTestId(
          'EditTopupScheduleModal.17375654-15d0-423a-8395-4358e600ced8'
        )}
        onDeleteAutoTopup={onDeleteAutoTopup}
        ref={ref}
        loading={deleteAutoTopupLoading}
      />
    </PageContainer>
  );
};
const style = (AppStylesV2) =>
  StyleSheet.create({
    contentSection: {paddingBottom: AppStylesV2.page_padding, flex: 1},
    contentRow: {
      alignItems: 'baseline',
      justifyContent: 'center',
      flexDirection: 'row',
      marginTop: 16,
    },
    bottomContentRow: {
      maxWidth: '80%',
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      marginTop: 12,
      paddingHorizontal: 44,
    },
    line: {
      height: 1,
      width: '90%',
      alignSelf: 'center',
      backgroundColor: AppStylesV2.background_light,
      opacity: 0.2,
      marginVertical: 16,
    },
    bottomCircle: {
      position: 'absolute',
      right: 0,
      marginTop: 0,
      width: 34,
      height: 34,
      borderRadius: 34,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.solid_color_17,
    },
    circle: {
      marginTop: 10,
      width: 34,
      height: 34,
      borderRadius: 34,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.solid_color_17,
    },
    nameContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 40,
      height: 40,
      marginRight: -11,
      backgroundColor: AppStylesV2.new_color_40,
      borderRadius: 48,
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
      paddingHorizontal: AppStylesV2.page_padding,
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
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: 36,
      backgroundColor: AppStylesV2.background_default,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_inverted,
      fontWeight: 'normal',
      fontSize: 16,
    },
    amount: {
      marginHorizontal: 5,
      height: 50,
    },
  });
