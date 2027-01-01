//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {
  SliderModalV2,
  SliderModalTitle,
} from '../../components/SliderModalV2/sliderModalV2';
import {
  MultiStepFlow,
  MultiStepFlowContext,
} from '../../components/MultiStepFlow/multiStepFlow';
import {useDispatch, useSelector} from 'react-redux';

import type {GetUserExpenseGroupBalanceDetailsItem} from '../../features/Qatta/api/splitwise.types';
import {Util} from 'urpay/utils';
import LabelValue from '../../components/LabelValue/labelValue';
import Text from '../../components/Text';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import PageContainer from '../../components/PageContainer';
import {SattleGroupExpenssIVR} from '../groups/sattleGroupExpenssIVR';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import API from '../../api';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import {SetToast} from 'urpay/redux/redux.actions';
import {Button_Icon} from '../../components/Button.Icon';
import OTP from '../../components/OTP';
import Button from '../../components/ButtonV2';
import type {
  GetUserGroupExpenseSharesListItem,
  GetUserGroupExpenseSharesListExpenseItem,
  SubProcessesType,
} from '../../features/Qatta/api/splitwise.types';
import {ListView} from '../../components/ListView';
import {ExpenseListEmptyListView} from '../expenseAddGroupExpense/expenssEptyView';
import Card from '../../components/Card';
import {CircleIconView} from '../../components/CircleIconView';
import {Loader} from '../../components/Loader';
import {
  getUserAvailableBalance,
  getUserConsumerId,
  getUserConsumerName,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import TopupModel from 'src/container/addMoney/components/topupModel';
import {useTheme} from 'src/Theme/useTheme';

type SettleIndividualExpenseSliderContextType = {
  activeStepSetter: (step: number) => void,
  settleExpense: Promise<void>,
  expense: GetUserGroupExpenseSharesListExpenseItem,
  getOtpRef: () => string,
  setOtpRef: (otp: string) => void,
  getDateRef: () => string,
  setDateRef: (otp: string) => void,
  onConfirm: () => void,
  getProcessId: () => string,
  getSuccessAction: () => void,
  setSuccessAction: (action: () => void) => void,
  closeSlider: () => void,
  onSuccess: () => void,
};
type Props = {
  element: GetUserGroupExpenseSharesListExpenseItem,
};
export const SettleIndividualExpenseSlider = React.forwardRef(
  (props: Props, ref) => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const dispatch = useDispatch();

    const [activeStep, setActiveStep] = React.useState(0);
    const userMobile = useSelector(getUserMobile);
    const wallets = useSelector(getUserWallets);
    const consumerId = useSelector(getUserConsumerId);
    const availableBalance = useSelector(getUserAvailableBalance);
    const ivrRef = React.useRef();
    const otpRef = React.useRef();
    const [isAddMoneyModalOpen, setIsAddMoneyModalOpen] = React.useState(false);

    const dateRef = React.useRef(
      moment(new Date()).locale('en').format('YYYY-MM-DD hh:mm:ss').toString()
    );
    const succeedd = React.useRef<boolean>(false);
    const footerButtonRef = React.useRef();
    const processId = React.useRef();
    const successAction = React.useRef();
    const getOtpRef = () => {
      return otpRef.current;
    };
    const getProcessId = () => {
      return processId.current;
    };
    const setOtpRef = (otp: string) => {
      otpRef.current = otp;
    };
    const getSuccessAction = () => {
      successAction.current();
    };
    const setSuccessAction = (action: () => void) => {
      successAction.current = action;
    };
    const getDateRef = () => {
      return dateRef.current;
    };

    const setDateRef = (otp: string) => {
      dateRef.current = otp;
    };

    const activeStepSetter = (step: number = 0) => {
      setActiveStep(step);
    };
    const myShare: GetUserGroupExpenseSharesListItem =
      props?.element?.shares?.find(
        (element: GetUserGroupExpenseSharesListItem) =>
          element.sharePartyId === consumerId
      );
    const settleExpense = async () => {
      try {
        const settleExpenseResponse =
          await API.API_Calls.Splitwise.executeMoneyTransferNetSettlement({
            groupId: props.element.groupId,
            expenseId: props.element.expenseId,
            expenseSharesList: [
              {
                userOwesPartyId: myShare.sharePartyId,
                owesAmount: myShare.shareAmount,
                owesAmountCurrency: myShare.shareCurrency,
                userOwesToPartyId: myShare.payToPartyId,
              },
            ],
          });
        if (settleExpenseResponse.withError === true) {
          if (settleExpenseResponse?.errorCode === 'E430191') {
            processId.current = settleExpenseResponse.body.processId;
            succeedd.current = true;
            setActiveStep(2);
            ivrRef.current.open();
          } else {
            dispatch(
              SetToast(
                API.getErrorMessage(settleExpenseResponse.errorCode),
                'danger'
              )
            );

            return;
          }
        }
        processId.current = settleExpenseResponse.body.processId;
        succeedd.current = true;
        setActiveStep(2);
      } catch (e) {
        console.error(e);
      }
    };

    const onConfirm = async () => {
      if (myShare.shareAmount > availableBalance) {
        return Util.Functions.Alert(
          t('general.insufficient'),
          t('general.messages.32', {
            amt1: Number(myShare.shareAmount - availableBalance).toFixed(2),
          }),
          'funds',
          t('general.yes'),
          t('general.cancel'),
          (id, isSuccess) => {
            if (isSuccess === true) {
              setIsAddMoneyModalOpen(true);
            }
          }
        );
      }

      await sendOTP();
    };
    const sendOTP = async () => {
      try {
        const response = await API.API_Calls.Authentication.generateOTP({
          mobileNumber: userMobile,
          purpose: Util.Constants.OTP_GENERATION_PURPOSE.SPLIT_WISE,
          params: {
            sourceWalletNumber: wallets[0].id,
            AMOUNT: myShare.shareAmount.toString(),
            DATE_TIME: dateRef.current,
          },
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        API.setHeaderData({otpToken: response.body.OTPToken});
        otpRef.current = response.body.OTPReference;
        setActiveStep(1);
      } catch (e) {
        console.error(e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    };

    const closeSlider = () => {
      ref.current.close();
    };

    const titleRenderer = () => {
      if (activeStep === 0) {
        return t('expenses.confirm');
      }
      return null;
    };
    const onClose = () => {
      if (succeedd.current) {
        props.onSuccess();
      }

      setActiveStep(0);
    };

    return (
      <View {...getTestId('View.fe1c035e-d1fc-46a6-9b24-2a5d3045ecc5')}>
        <SliderModalV2
          {...getTestId('SliderModalV2.6c2288c8-6c81-4f97-89d6-810c3a2d3fcb')}
          ref={ref}
          alwaysRendered={false}
          onClose={onClose}
          style={{backgroundColor: AppStylesV2.background_light}}
          footerComponent={
            <Footer
              {...getTestId('Footer.e51cf65d-f70b-4b57-92f8-fc8923fcbbdc')}
              step={activeStep}
              firstAction={onConfirm}
              secondAction={getSuccessAction}
              ref={footerButtonRef}
              closeSlider={closeSlider}
            />
          }>
          {activeStep === 0 && (
            <View
              {...getTestId('View.da6f6707-c1a0-4be4-ba14-28c64e0ef8c0')}
              style={{paddingHorizontal: AppStylesV2.page_padding}}>
              <SliderModalTitle
                {...getTestId(
                  'SliderModalTitle.0c7cb24c-cf26-4a04-acb8-c30a3b0e232d'
                )}
                title={titleRenderer()}
                subTitle={t('expenses.messages.subTitleIndExpense')}
              />
            </View>
          )}
          <MultiStepFlow
            {...getTestId('MultiStepFlow.84366530-5386-4e55-b4de-e59b61543468')}
            states={{
              activeStepSetter: activeStepSetter,
              settleExpense: settleExpense,
              expense: props.element,
              getOtpRef: getOtpRef,
              setOtpRef: setOtpRef,
              getDateRef: getDateRef,
              setDateRef: setDateRef,
              onConfirm: onConfirm,
              getProcessId: getProcessId,
              footerButtonRef: footerButtonRef,
              successAction: successAction,
              setSuccessAction: setSuccessAction,
              getSuccessAction: getSuccessAction,
              closeSlider: closeSlider,
            }}
            activeStep={activeStep}>
            <Confirmation
              {...getTestId(
                'Confirmation.57d7772b-578c-42de-8574-d9b508137a57'
              )}
              element={props.element}
            />
            <SettleIndividualExpenseOTP
              {...getTestId(
                'SettleIndividualExpenseOTP.a1a64c05-ffbe-4d00-9994-2ac7b1adf0a8'
              )}
            />
            <Result
              {...getTestId('Result.5f822875-5d31-421f-a545-4477e3b91254')}
            />
          </MultiStepFlow>
          <SattleGroupExpenssIVR
            {...getTestId(
              'SattleGroupExpenssIVR.c2d1699e-699a-43c4-9044-8914714b80e0'
            )}
            ref={ivrRef}
            data={{
              name: Util.Functions.returnSplitExpenseDisplayedContactNumber(
                props?.element?.expensePaidByPartyMobile,
                props?.element?.expensePaidByNickname
              ),
              amount: myShare?.shareAmount,
            }}
          />
        </SliderModalV2>
        <TopupModel
          {...getTestId('TopupOptions.089a642e-1841-4253-b22e-00cbb34e5976')}
          isOpen={isAddMoneyModalOpen}
          onClose={() => {
            setIsAddMoneyModalOpen(false);
          }}
        />
      </View>
    );
  }
);

type settleIndividualExpenseOTPProps = {
  element: GetUserGroupExpenseSharesListItem,
};
const SettleIndividualExpenseOTP = (props: settleIndividualExpenseOTPProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext: SettleIndividualExpenseSliderContextType =
    React.useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [forceResend, setForceResend] = React.useState(false);
  const userMobile = useSelector(getUserMobile);
  const wallets = useSelector(getUserWallets);
  const consumerId = useSelector(getUserConsumerId);
  const customerMobile = userMobile;
  const lastFourDigit = customerMobile.substr(customerMobile.length - 4);
  const goBack = () => {
    multiStepContext?.activeStepSetter(2);
  };

  const myShare: GetUserGroupExpenseSharesListItem =
    multiStepContext?.expense?.shares?.find(
      (element: GetUserGroupExpenseSharesListItem) =>
        element.sharePartyId === consumerId
    );
  const submitOTP = async (otp: string) => {
    setIsSubmitting(true);
    // verify otp
    const dateFormat = moment(new Date())
      .format('YYYY-MM-DD hh:mm:ss')
      .toString();
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: multiStepContext.getOtpRef(),
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.SPLIT_WISE,
        params: {
          // ...params,
          sourceWalletNumber: wallets[0].id,
          AMOUNT: myShare.shareAmount.toString(),
          DATE_TIME: multiStepContext.getDateRef(),
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));

        setIsSubmitting(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});

      multiStepContext.settleExpense();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setIsSubmitting(false);
      return Promise.reject();
    }
    setIsSubmitting(false);
  };
  const resendOTP = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        otpRef: multiStepContext.getOtpRef(),
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      multiStepContext.setOtpRef(response.body.reference);
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  return (
    <View
      {...getTestId('View.216c8165-b612-4f02-9e6a-4e21c6a242b0')}
      style={{flex: 1}}>
      <Button_Icon
        style={{position: 'absolute', left: 6, top: 10}}
        icon={'Back'}
        color={AppStylesV2.secondary_yellow}
        size={20}
        onPress={goBack}
      />
      <OTP
        {...getTestId('OTP.dbfe1afb-0200-44b8-a6d4-ad5f93a6856f')}
        autoFocus={true}
        submitting={isSubmitting}
        onSubmit={submitOTP}
        resendAction={resendOTP}
        title={t('authentication.verificationCode')}
        message={t('authentication.messages.3') + ' 05XXXX' + lastFourDigit}
        forceResend={forceResend}
        setForceResend={setForceResend}
        close={() => {}}
        isPage={false}
      />
      <Loader
        {...getTestId('Loader.1ac8160a-0fe2-46f1-bffa-09c0c50685f5')}
        visible={isSubmitting}
      />
    </View>
  );
};

type ConfirmationProps = {};
const Confirmation = (props: ConfirmationProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const consumerId = useSelector(getUserConsumerId);
  const consumerName = useSelector(getUserConsumerName);
  const multiStepContext =
    React.useContext<SettleIndividualExpenseSliderContextType>(
      MultiStepFlowContext
    );
  const myShare: GetUserGroupExpenseSharesListItem =
    multiStepContext.expense.shares.find(
      (element: GetUserGroupExpenseSharesListItem) =>
        element.sharePartyId === consumerId
    );
  const renderSattlingAmount = () => {
    let toPayDisplayList = [];

    toPayDisplayList.push({
      label:
        t('expenses.to') +
        ' ' +
        Util.Functions.returnSplitExpenseDisplayedContactNumber(
          multiStepContext.expense.expensePaidByPartyMobile,
          multiStepContext.expense.expensePaidByNickname
        ),
      value:
        Util.Functions.MoneyFormat(myShare.shareAmount) +
        ' ' +
        t('general.sar'),
    });
    toPayDisplayList.push({
      label: 'line',
    });

    return (
      <View {...getTestId('View.f25ffcba-9c0f-42ba-888e-b56c0f41900b')}>
        {<LabelValue data={toPayDisplayList} />}
      </View>
    );
  };
  const expenseDetails = () => {
    return (
      <View {...getTestId('View.e09f8082-d496-4e63-beb1-f2ca15b64809')}>
        <PageSpace
          {...getTestId('PageSpace.f0de530d-8529-4648-9c50-c4b06361619d')}
        />
        <Text
          {...getTestId('Text.5ff9f00d-c8a0-4917-b5c9-516e33caf14a')}
          color={AppStylesV2.content_paragraph}
          size={6}
          weight={'bold'}>
          {t('expenses.expensesDetails')}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.3143f91b-83e0-4d76-9960-d8bddabea5fb')}
        />
        <LabelValue
          data={[
            {
              label: t('expenses.from'),
              value: consumerName.en,
            },
            {label: 'line'},
          ]}
        />
        <PageSpace
          {...getTestId('PageSpace.4e08ea01-6271-4828-bb39-663b5a466c93')}
        />
        <Text
          {...getTestId('Text.effcdde1-faa9-4b27-9592-31f4764ba65e')}
          color={AppStylesV2.content_paragraph}
          size={6}
          weight={'bold'}>
          {t('expenses.amountDetails')}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.443ebc54-9860-434d-93b0-12df013c0472')}
        />
      </View>
    );
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.724e6b33-2191-43d7-a15e-0334c65cd992')}
      style={{
        marginHorizontal: AppStylesV2.page_padding,
        backgroundColor: AppStylesV2.background_light,
      }}>
      {expenseDetails()}
      {renderSattlingAmount()}
    </PageContainer>
  );
};

type ResultProps = {};
const Result = (props: ResultProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch;
  const [settledList, setSettledList] = React.useState();
  const isPaymentPending = React.useRef(true);
  const multiStepContext =
    React.useContext<SettleIndividualExpenseSliderContextType>(
      MultiStepFlowContext
    );

  React.useEffect(() => {
    refreshingAmount();
    multiStepContext.setSuccessAction(refreshingAmount);
  }, []);
  const returnedMessage = () => {
    if (isPaymentPending.current) {
      return t('expenses.messages.pendingResultPaymnet', {
        amount: `${multiStepContext.expense.expenseAmount} ${t(
          `general.currencies.${multiStepContext.expense.expenseCurrency.toLocaleLowerCase()}`
        )}`,
      });
    }
    return t('expenses.messages.executeSuccessMessage', {
      amount: `${multiStepContext.expense.expenseAmount} ${t(
        `general.currencies.${multiStepContext.expense.expenseCurrency.toLocaleLowerCase()}`
      )}`,
    });
  };

  const refreshingAmount = async () => {
    try {
      const response =
        await API.API_Calls.Splitwise.walletToWalletStatusInquiry({
          processId: multiStepContext.getProcessId(),
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      let done = true;
      const list = response.process.subProcesses.map(
        (element: SubProcessesType) => {
          if (
            done &&
            element.currencies.SAR.subprocessStatus !== 'SUCCESS' &&
            element.currencies.SAR.subprocessStatus !== 'FAILED'
          ) {
            done = false;
          }

          return {
            settled: element.currencies.SAR.subprocessStatus,
            nickName: element.otherNickName,
            mobile: element.otherMobile,
            partyId: element.otherPartyId,
            amount: element.currencies.SAR.amount,
          };
        }
      );
      setSettledList(list);
      if (done) {
        isPaymentPending.current = false;
        multiStepContext.setSuccessAction(multiStepContext.closeSlider);
        multiStepContext.footerButtonRef.current.RefreshSetter(false);
      }

      return;
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View {...getTestId('View.9db1a598-9cba-4b43-8d77-c3625f465a3a')}>
      <View
        {...getTestId('View.e4f6eb9b-d663-446c-a5ea-b1660eca7754')}
        style={{paddingTop: 100}}>
        <SuccessNewContainer
          {...getTestId(
            'SuccessNewContainer.ef24a3b6-3ff3-484a-a8c6-fdca25e9fa8a'
          )}
          style={{paddingTop: 0, marginTop: 0}}
          message={returnedMessage()}
          title={t('expenses.thankYou')}>
          <ListView
            {...getTestId('ListView.d041cee1-a272-4faa-85ac-e84457ee40aa')}
            listStyle={{width: '100%'}}
            EmptyComponent={<ExpenseListEmptyListView type={'settleExpense'} />}
            onRefresh={() => Promise.resolve()}
            onLoadMore={() => Promise.resolve()}
            onReisScrollEnabled={false}
            data={settledList}
            sectionHeaderTextSize={7}
            sectionHeaderTextStyle={{color: AppStylesV2.content_paragraph}}
            renderComponent={(componentParams: {
              item: ItemProps,
              index: number,
            }) => (
              <Item
                index={componentParams.index}
                {...getTestId(
                  'Item.3b2c6ef5-f8e5-4b41-b5f6-d9ecb8866d95' +
                    componentParams.index
                )}
                {...componentParams.item}
              />
            )}
          />
        </SuccessNewContainer>
        <PageSpace
          {...getTestId('PageSpace.4dd51ea5-12ec-478b-a138-1eff59543efa')}
        />
      </View>
    </View>
  );
};
type ItemProps = {
  settled: string,
  nickName: string,
  mobile: string,
  partyId: string,
  amount: number,
};
const Item = (props: ItemProps) => {
  const {AppStylesV2} = useTheme();
  const returnedNikeName =
    Util.Functions.returnSplitExpenseDisplayedContactNumber(
      props.mobile,
      props.nickName
    );
  const {t} = useTranslation();
  const statusRenderer = () => {
    switch (props.settled) {
      case 'FAILED':
        return (
          <Text
            {...getTestId('Text.8a6f5b30-1c3b-415e-b24f-59474b06374f')}
            color={AppStylesV2.content_negative}
            size={4}
            numberOfLines={1}
            weight={'regular'}>
            {t('expenses.failed')}
          </Text>
        );
      case 'INITIATIED':
        return (
          <Text
            {...getTestId('Text.8471d239-6cf6-4f23-845d-a901a737d1e4')}
            color={AppStylesV2.content_paragraph}
            size={4}
            numberOfLines={1}
            weight={'regular'}>
            {t('expenses.pending')}
          </Text>
        );
      case 'SUCCESS':
        return (
          <Text
            {...getTestId('Text.12da2c46-b0dd-4744-b970-cd55bc330040')}
            color={AppStylesV2.content_positive}
            size={4}
            numberOfLines={1}
            weight={'regular'}>
            {t('expenses.success')}
          </Text>
        );
    }
  };
  return (
    <Card
      onPress={() => {}}
      style={{
        marginBottom: 5,
        borderColor: AppStylesV2.border_default,
        width: '100%',
        borderBottomWidth: 1,
      }}>
      <View
        {...getTestId('View.8b498469-e2be-4f20-bdf0-15e35cbe328f')}
        style={{alignItems: 'center', flexDirection: 'row'}}>
        <CircleIconView
          {...getTestId('CircleIconView.659e8561-dd2f-446e-a65f-94b8ad9a7c81')}
          type={'text'}
          icon={{color: AppStylesV2.content_inverted}}
          size={50}
          ratio={0.5}
          withUrPayLogo={props.partyId !== undefined}
          bg={Util.Functions.GetNameBgColor(returnedNikeName)}
          label={returnedNikeName}
        />
        <View
          {...getTestId('View.c91176cf-288f-4cd5-b529-f99c8e1511c8')}
          style={{
            flex: 1,
            flexDirection: 'column',
            marginStart: 10,
            paddingEnd: 20,
          }}>
          <Text
            {...getTestId('Text.35759ac1-144e-4e2c-8b93-f8679914bea1')}
            size={5}
            numberOfLines={1}
            weight={'regular'}
            style={{color: AppStylesV2.primary_600}}>
            {returnedNikeName}
          </Text>
          <Text
            {...getTestId('Text.ae0fb63f-879c-4f69-a836-d55092ededfa')}
            color={AppStylesV2.content_paragraph}
            size={1}
            numberOfLines={1}
            weight={'regular'}>
            {Util.Functions.MoneyFormat(props.amount) + ' ' + 'SAR'}
          </Text>
        </View>
        <View
          {...getTestId('View.59cc0259-91a6-45a7-958b-a59c879eee09')}
          style={{
            marginStart: 'auto',
            alignItems: 'flex-end',
          }}>
          {statusRenderer()}
        </View>
      </View>
    </Card>
  );
};
type FooterProps = {
  firstAction: () => void,
  secondAction: () => void,
  step: number,
  getSuccessAction: () => void,
};
const Footer = React.forwardRef((props: FooterProps, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [isDisabled, setIsDisabled] = React.useState(true);
  const [isRefreshed, setRefreshed] = React.useState(true);
  React.useImperativeHandle(ref, () => ({
    disableSetter,
    returnIsDisabled,
    RefreshSetter,
  }));

  const disableSetter = (condition: boolean) => {
    setIsDisabled(condition);
  };
  const RefreshSetter = (state: boolean) => {
    setRefreshed(state);
  };

  const returnIsDisabled = () => {
    return isDisabled;
  };
  if (props.step === 0) {
    return (
      <View
        {...getTestId('View.6c858aac-1ea9-401e-b95f-c556d12ba07c')}
        style={{padding: AppStylesV2.page_padding}}>
        <Button
          label={t('expenses.settleConfirmButt')}
          action={props.firstAction}
        />
      </View>
    );
  }
  if (props.step === 2) {
    if (isRefreshed) {
      return (
        <View
          {...getTestId('View.0cbcaecc-d087-4cc7-86b4-23dc753d57f6')}
          style={{padding: AppStylesV2.page_padding}}>
          <Button label={t('expenses.refresh')} action={props.secondAction} />
        </View>
      );
    }

    return (
      <View
        {...getTestId('View.ebf3a697-8a6e-4035-a61c-25fb4d7006fe')}
        style={{padding: AppStylesV2.page_padding}}>
        <Button label={t('expenses.done')} action={props.secondAction} />
      </View>
    );
  }
  return null;
});
