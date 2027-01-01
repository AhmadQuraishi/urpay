// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import Text from '../../components/Text';
import {Loader} from '../../components/Loader';
import {ManageExpenseViewDetails} from './manageExpenseViewDetails';
import {ManageExpenseAction} from './manageExpenseAction';

import {ActivityIndicator} from '../../components/ActivityIndicator';
import _ from 'lodash';

import {Util} from 'urpay/utils';
import type {GetUserGroupExpenseSharesListItem} from '../../features/Qatta/api/splitwise.types';
import Button from '../../components/ButtonV2';
import {SettleIndividualExpenseSlider} from './settleindividualExpenseSlider';
import {SendReminderIndividualExpense} from './sendReminderIndividualExpense';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  expenseDetails: Object,
  initialStep?: number,
  onSuccessManualSettle: () => void,
  refresh: () => {},
};

export const ManageExpense: * = React.memo(
  React.forwardRef(({initialStep = 0, ...props}: Props, ref): * => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const modalRef = React.useRef();
    const dispatch = useDispatch();
    const [activeStep, setActiveStep] = React.useState(initialStep);
    const consumerId = useSelector(getUserConsumerId);
    const [loading, setLoading] = React.useState(false);
    const [data, setData] = React.useState({
      actionType: '',
      expenseId: props.expenseDetails?.expenseId,
      groupId: props.expenseDetails?.groupId,
      expenseDetails: null,
      paidByMe: false,
    });
    const settleSingleSlider = React.useRef();
    const myShare = React.useRef<GetUserGroupExpenseSharesListItem>();
    const sendReminder = React.useRef();
    const updateSuccesse = React.useRef(false);
    React.useEffect(() => {
      getExpenseDetails();
    }, []);

    //Access component open and close from the parent without any event
    React.useImperativeHandle(ref, () => ({
      close: close,
      open: open,
    }));

    const updatetData = (newInfo) => {
      setData({...data, ...newInfo});
    };

    const getData = () => {
      return data.expenseDetails;
    };
    const getExpenseDetails = async () => {
      try {
        setLoading(true);
        const response =
          await API.API_Calls.Splitwise.getUserGroupExpenseSharesList({
            groupId: props.expenseDetails?.groupId,
            expenseId: props.expenseDetails?.expenseId,
            expenseSharesStatus: 'ALL',
            outputType: 'WITH_SHARES',
          });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setLoading(false);
          return;
        }
        // check if current user is the payer
        let paidByMe = response.expenses[0].expensePaidByPartyId === consumerId;
        let payerContact = _.find(
          response.expenses[0].shares,
          response.expenses[0]?.shares?.sharePartyId ===
            response?.expenses[0]?.expensePaidByPartyId
        );
        myShare.current = response.expenses[0].shares.find(
          (element: GetUserGroupExpenseSharesListItem) =>
            element.sharePartyId !== undefined &&
            element.sharePartyId === consumerId
        );
        setData({
          expenseDetails: response.expenses[0],
          paidByMe: paidByMe,
          payerContact: payerContact,
        });
        updateSuccesse.current = true;
        //multiStepContext.setActiveStep(4);
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setLoading(false);
    };

    const getHeaderTitle = () => {
      switch (activeStep) {
        case 0:
          return props.expenseDetails?.expenseName;
          break;
        case 1:
          return t('expenses.enterAmount');
          break;
        default:
          return '';
          break;
      }
    };

    const getHeaderMessage = () => {
      if (activeStep === 0) {
        return (
          Util.Functions.MoneyFormat(props.expenseDetails?.expenseAmount) +
          ' ' +
          t('general.sar')
        );
      } else if (activeStep === 3) {
        return '';
      } else {
        return '';
      }
    };

    const handleBack = () => {
      if (activeStep == 0) {
        close();
      } else if (activeStep == 1) {
        setActiveStep(0);
      }
    };

    const open = () => {
      modalRef.current.open('top');
    };

    const onClose = () => {
      if (updateSuccesse.current === true) {
        if (typeof props.onSuccessManualSettle === 'function') {
          props.onSuccessManualSettle();
        }
      }

      setActiveStep(0);
      //close();
    };

    const close = () => {
      //onClose();
      modalRef.current.close();
    };

    const setStep = (step: number) => {
      setActiveStep(step);
    };

    const shareSettled = () => {
      try {
        getExpenseDetails();
      } catch (e) {
        console.error('getExpenseDetails', e);
      }
    };

    const openSettleSingleSlider = () => {
      return settleSingleSlider.current.open('top');
    };
    const openSendReminderSlider = () => {
      sendReminder.current.open('top');
    };

    return (
      <>
        <SliderModalV2
          {...getTestId('SliderModalV2.60cfc6ef-aea2-4d3f-ba24-1b855f598fbb')}
          ref={modalRef}
          snapPoint={600}
          onClose={onClose}
          biggerHeader={true}
          style={{
            backgroundColor: AppStylesV2.background_light,
          }}
          footerComponent={() =>
            myShare.current !== undefined && (
              <View
                {...getTestId('View.671579ef-9295-4729-b30e-f55617d8d46c')}
                style={{padding: AppStylesV2.page_padding, paddingTop: 0}}>
                <Button
                  icon={
                    data.expenseDetails?.expensePaidByPartyId === consumerId
                      ? 'Refresh'
                      : 'Union2'
                  }
                  iconFill={AppStylesV2.content_inverted}
                  label={
                    data.expenseDetails?.expensePaidByPartyId === consumerId
                      ? t('expenses.sendReminder')
                      : t('expenses.settleExpense')
                  }
                  action={
                    data.expenseDetails?.expensePaidByPartyId === consumerId
                      ? openSendReminderSlider
                      : openSettleSingleSlider
                  }
                  loading={data.expenseDetails === null}
                  disabled={
                    data.expenseDetails === null ||
                    (data.expenseDetails.isSettled &&
                      data.expenseDetails?.expensePaidByPartyId ===
                        consumerId) ||
                    (myShare.current?.shareSettled &&
                      data.expenseDetails?.expensePaidByPartyId !== consumerId)
                  }
                />
              </View>
            )
          }
          withBack={true}
          backAction={handleBack}>
          {loading ? (
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.9a11cd3d-d233-49c8-a679-6ee395c648dc'
              )}
            />
          ) : (
            <>
              <SliderModalTitle
                {...getTestId(
                  'SliderModalTitle.2ed1e561-53bd-484c-81c6-36089f17f0da'
                )}
                title={getHeaderTitle()}
                icon={{
                  onPress: handleBack,
                  size: 15,
                  color: AppStylesV2.secondary_yellow,
                  name: 'Back',
                }}
              />
              {activeStep == 0 && (
                <View
                  {...getTestId('View.13553976-24d7-4103-9298-1d869545dff4')}
                  style={{marginHorizontal: 40, marginVertical: 20}}>
                  <Text
                    {...getTestId('Text.7350a271-87ff-4053-a79b-c4dbd7760de8')}
                    size={8}
                    style={{textAlign: 'center'}}
                    color={AppStylesV2.content_paragraph}>
                    {getHeaderMessage()}
                  </Text>
                </View>
              )}
              <MultiStepFlow
                {...getTestId(
                  'MultiStepFlow.bbf700fc-970e-4e1b-9d54-005d7ca62861'
                )}
                unmountComp={false}
                keepComponentIndex={[0]}
                activeStep={activeStep}
                states={{
                  setActiveStep: setStep,
                  setData: updatetData,
                  shareSettled: shareSettled,
                  refresh: props.refresh,
                  close: close,
                  data,
                }}>
                <ManageExpenseViewDetails
                  {...getTestId(
                    'ManageExpenseViewDetails.1ea32839-1e40-45ad-9792-339eb9ef60d0'
                  )}
                  onRateClose={props.onRateClose}
                />
                <ManageExpenseAction
                  {...getTestId(
                    'ManageExpenseAction.5202a942-9ccc-4e46-8db6-149f68f36249'
                  )}
                />
                {/*<ManageExpenseResult />*/}
              </MultiStepFlow>
            </>
          )}
        </SliderModalV2>

        <Loader
          {...getTestId('Loader.8f501f45-932f-4704-aa29-27872616fec4')}
          visible={false}
        />

        {data?.expenseDetails?.expenseId !== undefined && (
          <SettleIndividualExpenseSlider
            {...getTestId(
              'SettleIndividualExpenseSlider.4e3b2703-17ad-42f1-b66c-a4c8aa2988d9'
            )}
            ref={settleSingleSlider}
            element={data.expenseDetails}
            getMyELement={getData}
            onSuccess={getExpenseDetails}
          />
        )}
        <SendReminderIndividualExpense
          {...getTestId(
            'SendReminderIndividualExpense.7fa6686f-5631-4dd7-a0fa-49dcec92d873'
          )}
          ref={sendReminder}
          expense={data.expenseDetails}
        />
      </>
    );
  }),
  () => true
);
