//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';

import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';
import Button from '../../components/ButtonV2';
import API from '../../api';
import {useDispatch} from 'react-redux';

import {SetToast} from 'urpay/redux/redux.actions';

import Text from '../../components/Text';
import PageContainer from '../../components/PageContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import type {GetUserExpenseGroupsType} from '../../features/Qatta/api/splitwise.types';
import SuccessContainer from '../../components/SuccessContainer/successContainer';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onSuccess: () => void,
  getSelectedGroup: () => GetUserExpenseGroupsType,
};
let CloseGroupExpense = (props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [withUnsettledBalances, setWithUnsettledBalances] =
    React.useState(null);
  const [activeStep, setActiveStep] = React.useState(0);
  const successModalHeight = React.useRef();
  const successModalRef = React.useRef();
  const onClose = () => {
    setActiveStep(0);
    setWithUnsettledBalances(null);
  };

  const onModalOpen = () => {
    const selectedGroupDetails = props.getSelectedGroup();
    if (
      selectedGroupDetails.groupBalanceAmountOwed !== 0 ||
      selectedGroupDetails.groupBalanceAmountOwe !== 0
    ) {
      setWithUnsettledBalances(true);
    } else {
      setWithUnsettledBalances(false);
    }
  };

  const closeGroup = async () => {
    // ref.current.close();
    // successModalRef.current.open('top');
    // return;
    try {
      const closeGroupResponse =
        await API.API_Calls.Splitwise.closeExpenseGroup({
          groupId: props.getSelectedGroup().groupId,
        });

      if (closeGroupResponse.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(closeGroupResponse.errorCode), 'danger')
        );
      }
      dispatch(
        SetToast(
          t('expenses.messages.closeGroupSuccess', {
            groupName: props.getSelectedGroup()?.groupName,
          }),
          'success'
        )
      );
      props.onSuccess(1);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.c84be107-11e0-44c6-9b50-e498a6c0acb0')}
        ref={ref}
        header={t('expenses.closeGroup')}
        biggerHeader={true}
        autoCalculateHeight={true}
        scrollEnabled={false}
        withPaddingBottom={false}
        bgColor={AppStylesV2.background_light}
        onClose={onClose}
        onOpened={onModalOpen}
        closeClickOutSide={false}
        Icon={'ArrowDownWithLine'}
        maxHeight={450}>
        {withUnsettledBalances === true && (
          <SendReminderContent
            {...getTestId(
              'SendReminderContent.8535ce2e-6ad1-4def-8b9f-19958fd3180c'
            )}
            groupName={props.getSelectedGroup()?.groupName}
            groupId={props.getSelectedGroup()?.groupId}
            onFinish={(withRefresh) => {
              if (withRefresh === true) {
                props.onSuccess(1);
              }
            }}
            closeModal={() => ref.current.close()}
            balanceAmount={props.getSelectedGroup()?.groupBalanceAmount}
          />
        )}
        {withUnsettledBalances === false && (
          <CloseGroupContent
            {...getTestId(
              'CloseGroupContent.0fa25ca4-3a1e-4740-b206-0f72c0495acf'
            )}
            closeGroup={closeGroup}
            groupName={props.groupName}
            groupId={props.getSelectedGroup()?.groupId}
            closeModal={(withRefresh: boolean) => {
              props.onSuccess(1);
              ref.current.close();
            }}
          />
        )}
      </SliderModalV2>
    </>
  );
};
CloseGroupExpense = React.forwardRef<Props>(CloseGroupExpense);

export {CloseGroupExpense};

type SendReminderContentProps = {
  onFinish: (withRefresh: boolean) => void,
  groupId: string,
  groupName: string,
  amount: string | number,
  closeModal: () => {},
  balanceAmount: number,
};
const SendReminderContent = (props: SendReminderContentProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const successModalRef = React.useRef();
  const [submitting, setSubmitting] = React.useState(false);

  const closeGroup = async () => {
    setSubmitting(true);
    let withRefresh: boolean = false;
    try {
      const closeGroupResponse =
        await API.API_Calls.Splitwise.closeExpenseGroup({
          groupId: props.groupId,
        });

      if (closeGroupResponse.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(closeGroupResponse.errorCode), 'danger')
        );
      }
      dispatch(
        SetToast(
          t('expenses.messages.reminderSuccess', {
            groupName: props.groupName,
          }),
          'success'
        )
      );
      successModalRef.current.open('top');
    } catch (e) {
      props.onFinish(false);
      props.closeModal();
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  };

  const closeSuccess = () => {
    props.onFinish(true);
    props.closeModal();
    successModalRef.current.close();
  };

  return (
    <>
      <View
        {...getTestId('View.5fc04add-4cb6-46d0-8579-256a64b67eb6')}
        style={{
          flex: 1,
          marginHorizontal: 30,
          justifyContent: 'space-between',
        }}>
        <View {...getTestId('View.9bbe1799-8aca-477a-b938-912f9aa0361b')}>
          <Text
            {...getTestId('Text.7d2ad381-ae9c-42ac-9a54-cb329ab97d4a')}
            align={'center'}
            color={AppStylesV2.content_paragraph}
            size={6}>
            {t('expenses.messages.closeAlert')}
          </Text>
        </View>
        <View {...getTestId('View.b6384cba-5a4b-4445-9000-04e1797952ba')}>
          <Button
            label={t('expenses.sendAReminder')}
            action={closeGroup}
            disabled={submitting}
            loading={submitting}
          />
        </View>
        <PageSpace
          {...getTestId('PageSpace.eb9fe8c7-f2a1-404f-871a-e08daca62bbf')}
        />
      </View>
      <SliderModalV2
        {...getTestId('SliderModalV2.28e16a38-9ca2-4b27-9042-d3c007258276')}
        ref={successModalRef}
        biggerHeader={true}
        autoCalculateHeight={true}
        scrollEnabled={false}
        withPaddingBottom={false}
        onClose={props.closeModal}
        bgColor={AppStylesV2.background_light}
        maxHeight={450}>
        <View
          {...getTestId('View.bcbf983b-aa6e-47b9-8ba2-e8ffcd1ff64e')}
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flex: 1,
          }}>
          <View
            {...getTestId('View.c027c5bd-e8ec-4b3e-8c4e-4c8821cb3d33')}
            style={{flex: 1, justifyContent: 'center'}}>
            <SuccessNewContainer
              {...getTestId(
                'SuccessNewContainer.8ab7001b-7d5d-4014-8e8f-1e38aa355006'
              )}
              message={t('expenses.messages.reminderSuccess')}
              title={Math.abs(props?.balanceAmount)?.toFixed(2)}
            />
          </View>
          <View
            {...getTestId('View.cbf85d8c-706a-4ecc-bc71-6ffab837dd28')}
            style={{
              flex: 1,
              justifyContent: 'flex-end',
              alignItems: 'center',
              width: '100%',
              paddingHorizontal: AppStylesV2.page_padding,
            }}>
            <Button
              label={t('general.done')}
              style={{
                marginBottom: 50,
              }}
              action={closeSuccess}
            />
          </View>
        </View>
      </SliderModalV2>
    </>
  );
};

const CloseGroupContent = (props: {
  closeModal: (withRefresh: boolean) => void,
  groupId: string,
  groupName: string,
}) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = React.useState(false);

  const closeGroup = async () => {
    setSubmitting(true);
    let refreshList = false;
    try {
      const closeGroupResponse =
        await API.API_Calls.Splitwise.closeExpenseGroup({
          groupId: props.groupId,
        });

      if (closeGroupResponse.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(closeGroupResponse.errorCode), 'danger')
        );
      }
      dispatch(
        SetToast(
          t('expenses.messages.closeGroupSuccess', {
            groupName: props.groupName,
          }),
          'success'
        )
      );
      refreshList = true;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      refreshList = false;
    } finally {
      setSubmitting(false);
      props.closeModal(refreshList);
    }
  };
  return (
    <View
      {...getTestId('View.d84b228b-8d8f-4482-9ae4-2dfa027e3264')}
      style={{
        flex: 1,
        marginHorizontal: 30,
        justifyContent: 'space-between',
      }}>
      <View {...getTestId('View.fb831c45-7753-4caa-b7c1-a6f64dca7857')}>
        <Text
          {...getTestId('Text.65b30db4-8119-4c7d-a363-fb47dc02c031')}
          align={'center'}
          color={AppStylesV2.content_paragraph}
          size={6}>
          {t('expenses.messages.closeAlert3', {groupName: props.groupName})}
        </Text>
      </View>
      <View {...getTestId('View.8b4cf693-33ab-4d47-af63-f07800973710')}>
        <Text
          {...getTestId('Text.26f3884a-bd84-4a43-ad61-ca7c747b6de6')}
          align={'center'}
          color={AppStylesV2.content_heading}
          style={{marginBottom: 35}}
          size={6}>
          {t('expenses.messages.closeAlert4')}
        </Text>
      </View>
      <View {...getTestId('View.926eeebf-979c-4006-b53c-eba51e05e599')}>
        <Button
          label={t('expenses.closeGroup')}
          type={'cancel'}
          disabled={submitting}
          loading={submitting}
          action={closeGroup}
        />
        <PageSpace
          {...getTestId('PageSpace.6023df1c-0684-42fc-a09a-c0264107b04e')}
        />
        <Button
          label={t('general.noThanks')}
          type={'cancel'}
          disabled={submitting}
          style={{backgroundColor: 'transparent'}}
          fontStyle={{color: AppStylesV2.content_negative}}
          action={props.closeModal}
        />
      </View>
      <PageSpace
        {...getTestId('PageSpace.a420dae5-a58b-441d-a5f4-4adb86524dab')}
      />
    </View>
  );
};
