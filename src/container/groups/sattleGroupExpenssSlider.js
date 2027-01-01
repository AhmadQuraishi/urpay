// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import {
  MultiStepFlow,
  MultiStepFlowContext,
} from '../../components/MultiStepFlow/multiStepFlow';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';
import Button from '../../components/ButtonV2';
import API from '../../api';

import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {SattleGroupExpenseSelector} from './sattleGroupExpenssSelector';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {Util} from 'urpay/utils';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Text from '../../components/Text';
import LabelValue from '../../components/LabelValue/labelValue';
import PageContainer from '../../components/PageContainer';
import {GetUserExpenseGroupBalanceDetailsItem} from '../../features/Qatta/api/splitwise.types';
import type {
  GetUserExpenseGroupsType,
  SubProcessesType,
} from '../../features/Qatta/api/splitwise.types';
import type {GroupDetailsType} from './expandGroupSlider.type';
import {SettleExpenseOtp} from './settleGroupExpenseOTP';
import {SattleGroupExpenssIVR} from './sattleGroupExpenssIVR';
import moment from 'moment';
import {ListView} from '../../components/ListView';
import {ExpenseListEmptyListView} from '../expenseAddGroupExpense/expenssEptyView';
import Card from '../../components/Card';
import {CircleIconView} from '../../components/CircleIconView';
import {
  getUserAvailableBalance,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import TopupModel from 'src/container/addMoney/components/topupModel';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onSuccess: (status: boolean) => void,
  getSelectedGroup: () => GetUserExpenseGroupsType,
  getCurrentDetails: () => GroupDetailsType,
  close: close,
};
export type ExpenseType = {
  expenseAmount: number,
  expenseCategory: string,
  expenseCreatedByNickname: string,
  expenseCreatedByPartyId: string,
  expenseCurrency: string,
  expenseDateTime: string,
  expenseDescription: string,
  expenseId: string,
  expenseName: string,
  expensePaidByNickname: string,
  expensePaidByPartyId: string,
  expenseSplitMethod: string,
  groupId: string,
  share: ShareType[],
  userAmount?: string,
};
export type ShareType = {
  expenseId: string,
  groupId: string,
  payToPartyId: string,
  payToPartyNickname: string,
  settledDateTime: string,
  shareAmount: number,
  shareCurrency: string,
  shareId: string,
  sharePartyId: string,
  sharePartyNickname: string,
  sharePercentage: number,
  shareSettled: boolean,
  shareSharesNumber: number,
};
export type SattleGroupExpenssSliderType = {
  activeStepSetter: (step: number) => void,
  expenses: GetUserExpenseGroupBalanceDetailsList,
  share: ShareType,
  addSelectedExpense: (expense: GetUserExpenseGroupBalanceDetailsItem) => void,
  removeSelectedExpense: (
    expense: GetUserExpenseGroupBalanceDetailsItem
  ) => void,
  selectedExpenses: GetUserExpenseGroupBalanceDetailsList,
  isItemSelected: (item: string) => boolean,
  total: {current: number},
  getCurrentDetails: () => GroupDetailsType,
  updateButtons: () => void,
  getReturnSelectedExpenses: () => GetUserExpenseGroupBalanceDetailsList,
  getOtpRef: () => string,
  setOtoRef: (otp: string) => void,
  setSuccessAction: (() => void) => void,
  getSuccessAction: () => void,
  getProcessId: () => string,
  closeSlider: () => void,
};

export type GetUserExpenseGroupBalanceDetailsList =
  GetUserExpenseGroupBalanceDetailsItem[];
export type BalanceDetails = {
  owesAmount: number,
  owesAmountCurrency: string,
  userOwesPartyId: string,
  userOwesPartyNickName: string,
  userOwesToPartyId: string,
  userOwesToPartyNickName: string,
};

let SattleGroupExpenseSlider = (props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const userAvailableBalance = useSelector(getUserAvailableBalance);
  const userWallets = useSelector(getUserWallets);
  const userMobile = useSelector(getUserMobile);
  const [activeStep, setActiveStep] = React.useState(0);

  const selectedExpenses = React.useRef<GetUserExpenseGroupBalanceDetailsList>(
    []
  );
  const succeedd = React.useRef(false);
  const total = React.useRef(0);
  const dispatch = useDispatch();
  const buttonRef = React.useRef();
  const otpRef = React.useRef(null);
  const [isAddMoneyModalOpen, setIsAddMoneyModalOpen] = React.useState(false);
  const ivrRef = React.useRef();
  const dateTimeRef = React.useRef(
    moment(new Date()).format('YYYY-MM-DD hh:mm:ss').toString()
  );
  const processId = React.useRef();
  const successAction = React.useRef();

  const getOtpRef = () => {
    return otpRef.current;
  };
  const setOtoRef = (newOtpRef: string) => {
    otpRef.current = newOtpRef;
  };
  const setSuccessAction = (action: () => void) => {
    successAction.current = action;
  };
  const getSuccessAction = () => {
    return successAction.current();
  };
  const getProcessId = () => {
    return processId.current;
  };

  const onConfirm = async () => {
    if (total.current > userAvailableBalance) {
      return Util.Functions.Alert(
        t('general.insufficient'),
        t('general.messages.32', {
          amt1: Number(total.current - userAvailableBalance).toFixed(2),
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
          sourceWalletNumber: userWallets[0].id,
          AMOUNT: total.current?.toString(),
          DATE_TIME: dateTimeRef.current,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.OTPReference;
      setActiveStep(2);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  const settleExpense = async () => {
    try {
      let shares = selectedExpenses.current.map(
        (element: GetUserExpenseGroupBalanceDetailsItem) => ({
          userOwesToPartyId: element.secondPartyId,
          owesAmount: element.netResultAmount,
          owesAmountCurrency: element.netResultCurrency,
          userOwesPartyId: element.firstPartyId,
        })
      );
      const settleExpenseResponse =
        await API.API_Calls.Splitwise.executeMoneyTransferNetSettlement({
          groupId: props.getCurrentDetails().groupBalanceDetails.groupId,
          expenseSharesList: shares,
        });
      if (settleExpenseResponse.withError === true) {
        if (settleExpenseResponse?.errorCode === 'E430191') {
          ivrRef.current.open('top');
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
      goNext();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e), 'danger'));
      console.error(e);
    }
  };

  const addSelectedExpense = (
    expense: GetUserExpenseGroupBalanceDetailsItem
  ) => {
    selectedExpenses.current = [...selectedExpenses.current, expense];
  };
  const removeSelectedExpense = (
    expense: GetUserExpenseGroupBalanceDetailsItem
  ) => {
    let newExpenses = selectedExpenses.current.filter(
      (element: GetUserExpenseGroupBalanceDetailsItem) =>
        element.secondPartyId !== expense.secondPartyId
    );
    selectedExpenses.current = newExpenses;
  };

  const getReturnSelectedExpenses = () => {
    return selectedExpenses.current;
  };
  const isItemSelected = (item: string) => {
    const foundItem = selectedExpenses.current.find(
      (element: GetUserExpenseGroupBalanceDetailsItem) =>
        element.secondPartyId === item
    );
    return foundItem !== undefined;
  };

  const goBack = () => {
    if (activeStep <= 0) {
      return;
    }
    setActiveStep((pre) => pre - 1);
  };
  const onClose = () => {
    setActiveStep(0);
    props.onSuccess(succeedd.current);

    selectedExpenses.current = [];
  };
  const activeStepSetter = (page) => {
    setActiveStep(page);
  };
  const goNext = () => {
    setActiveStep((pre) => pre + 1);
  };

  const getSuccessStatus = () => {
    return succeedd.current;
  };
  const updateButtons = (condition: boolean) => {
    buttonRef.current.updateButtons(condition);
  };

  const startTheSettle = async () => {
    await settleExpense();
  };
  const closeSlider = () => {
    return ref.current.close();
  };
  const renderTitle = () => {
    switch (activeStep) {
      case 0:
        return t('expenses.settleExpense');
      case 1:
        return t('expenses.confirmation');
      default:
        return '';
    }
  };
  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.a019307e-724b-4171-a78f-1baf49c33a94')}
        ref={ref}
        biggerHeader={true}
        alwaysRendered={false}
        withTopPadding={false}
        onClose={onClose}
        Icon={'ArrowDownWithLine'}
        withPaddingBottom={false}
        footerComponent={
          <SliderFooter
            {...getTestId('SliderFooter.74f56824-484a-450b-8626-5f04834e8364')}
            ref={buttonRef}
            secondAction={getSuccessAction}
            settleExpense={onConfirm}
            getSuccessStatus={getSuccessStatus}
            onSuccess={props.onSuccess}
            goNext={goNext}
            activeStep={activeStep}
            getSelectedShares={getReturnSelectedExpenses}
            close={props.close}
          />
        }
        style={{backgroundColor: AppStylesV2.background_light}}>
        <SliderModalTitle
          {...getTestId(
            'SliderModalTitle.613d0200-fd0b-44a9-85fd-b8db2be7612c'
          )}
          title={renderTitle()}
        />
        <MultiStepFlow
          {...getTestId('MultiStepFlow.c8f5fd9a-626e-49bc-b446-6b1d3ed1df54')}
          activeStep={activeStep}
          keepComponentIndex={[0]}
          slideOnStart={false}
          states={{
            activeStepSetter: activeStepSetter,
            setActiveStep: setActiveStep,
            selectedExpenses: selectedExpenses,
            removeSelectedExpense: removeSelectedExpense,
            addSelectedExpense: addSelectedExpense,
            isItemSelected: isItemSelected,
            getReturnSelectedExpenses: getReturnSelectedExpenses,
            total: total,
            getCurrentDetails: props.getCurrentDetails,
            getOtpRef: getOtpRef,
            setOtoRef: setOtoRef,
            updateButtons: updateButtons,
            setSuccessAction: setSuccessAction,
            getSuccessAction: getSuccessAction,
            getProcessId: getProcessId,
            footerButtonRef: buttonRef,
            closeSlider: closeSlider,
          }}>
          <SattleGroupExpenseSelector
            {...getTestId(
              'SattleGroupExpenseSelector.66dbac67-5c4d-4992-9927-8730fcbf759e'
            )}
          />
          <SettelGroupExpenseConfirm
            {...getTestId(
              'SettelGroupExpenseConfirm.5eba7017-3287-4dc5-b868-c79441f78b69'
            )}
          />
          <SettleExpenseOtp
            {...getTestId(
              'SettleExpenseOtp.345ab438-b46a-46a3-8cb1-02c3863c8e0e'
            )}
            onSuccess={startTheSettle}
            otpRef={otpRef}
            dateTime={dateTimeRef.current}
            amount={total.current?.toString()}
          />
          <Result
            {...getTestId('Result.d76e5189-58b7-4686-92cd-56064fede7d6')}
          />
        </MultiStepFlow>
        <TopupModel
          {...getTestId('TopupOptions.07e539f7-381f-497f-bd8b-5733a6b885f4')}
          isOpen={isAddMoneyModalOpen}
          onClose={() => {
            setIsAddMoneyModalOpen(false);
          }}
        />
      </SliderModalV2>
      <SattleGroupExpenssIVR
        {...getTestId(
          'SattleGroupExpenssIVR.806b9497-ffe9-4bf9-9e58-02e4371efcee'
        )}
        ref={ivrRef}
        data={{
          name: Util.Functions.returnSplitExpenseDisplayedContactNumber(
            getReturnSelectedExpenses()[0]?.secondMobile,
            getReturnSelectedExpenses()[0]?.secondNickName
          ),
          amount: total,
        }}
      />
    </>
  );
};
SattleGroupExpenseSlider = React.forwardRef<Props>(SattleGroupExpenseSlider);
export {SattleGroupExpenseSlider};

type SattelGroupExpenseSuccessPageProps = {
  amount: number,
};

const SattelGroupExpenseSuccessPage = React.memo(
  (props: SattelGroupExpenseSuccessPageProps) => {
    const {t} = useTranslation();
    const MultiStepContext: SattleGroupExpenssSliderType =
      React.useContext(MultiStepFlowContext);
    const returnedMessage = () => {
      return t('expenses.messages.executeSuccessMessage');
    };

    return (
      <View
        {...getTestId('View.d1942d51-54c6-4ca9-9151-ad8f3b393810')}
        style={{paddingTop: 100}}>
        <SuccessNewContainer
          {...getTestId(
            'SuccessNewContainer.ea28b5ac-8718-4450-b6a4-20dda03e8bf6'
          )}
          style={{paddingTop: 0, marginTop: 0}}
          message={returnedMessage()}
          title={
            Util.Functions.MoneyFormat(MultiStepContext.total.current) +
            ' ' +
            t('general.sar')
          }
        />

        <PageSpace
          {...getTestId('PageSpace.aab67d02-7bc0-449c-a9f0-4c4dcd87cdd7')}
        />
      </View>
    );
  }
);

type SettelGroupExpenseConfirmProps = {};
export const SettelGroupExpenseConfirm = (
  props: SettelGroupExpenseConfirmProps
): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext =
    React.useContext<SattleGroupExpenssSliderType>(MultiStepFlowContext);
  const dispatch = useDispatch();

  const renderSattlingAmount = () => {
    let toPayDisplayList = [];
    let total = 0;
    const paidTo = multiStepContext
      .getReturnSelectedExpenses()
      .forEach((element: GetUserExpenseGroupBalanceDetailsItem, index) => {
        total += element.netResultAmount;
        toPayDisplayList.push({
          label:
            t('expenses.to') +
            ' ' +
            Util.Functions.returnSplitExpenseDisplayedContactNumber(
              element.secondMobile,
              element.secondNickName
            ),
          value:
            Util.Functions.MoneyFormat(element.netResultAmount) +
            ' ' +
            t('general.sar'),
        });
        toPayDisplayList.push({
          label: 'line',
        });
        if (index === multiStepContext.getReturnSelectedExpenses().length - 1) {
          toPayDisplayList.push({
            label: t('expenses.total'),
            value: Util.Functions.MoneyFormat(total) + ' ' + t('general.sar'),
          });
        }
      });
    multiStepContext.total.current = total;
    return (
      <View {...getTestId('View.93aa64f2-d6d2-4890-bd63-b6b36c6621ec')}>
        {<LabelValue data={toPayDisplayList} />}
      </View>
    );
  };
  const expenseDetails = () => {
    return (
      <View {...getTestId('View.df5bb745-899f-48b6-bc90-7cb666993564')}>
        <Text
          {...getTestId('Text.5afa1fbd-bdcf-4983-a1d0-385a06528113')}
          color={AppStylesV2.content_paragraph}
          size={6}
          weight={'bold'}>
          {t('expenses.expensesDetails')}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.a3239b43-3920-4dfd-af5e-79e207eb29f4')}
        />
        <LabelValue
          data={[
            {
              label: t('expenses.from'),
              value:
                multiStepContext.getReturnSelectedExpenses()[0].firstNickName,
            },
            {label: 'line'},
          ]}
        />
        <PageSpace
          {...getTestId('PageSpace.b2bdbbf8-6829-49ab-ba25-5045a267805d')}
        />
        <Text
          {...getTestId('Text.4400e367-8380-4b52-aefb-2bb24a611947')}
          color={AppStylesV2.content_paragraph}
          size={6}
          weight={'bold'}>
          {t('expenses.amountDetails')}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.f227fbf8-013f-42ae-90fb-647bde6234c9')}
        />
      </View>
    );
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.3df25c6f-0238-430e-9a5d-ff6dc42f0deb')}
      style={{
        marginHorizontal: AppStylesV2.page_padding,
        backgroundColor: AppStylesV2.background_light,
      }}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.2350d423-c38b-477c-9899-acc36ad66fb5')}
        subTitle={t('expenses.messages.selectQttaConfirmAmtMsg')}
      />
      <PageSpace
        {...getTestId('PageSpace.e4059969-01cd-4b6d-92bf-246c98ba753a')}
      />
      {expenseDetails()}
      {renderSattlingAmount()}
    </PageContainer>
  );
};
type SliderFooterProps = {
  activeStep: number,
  getSelectedGroup: () => GetUserExpenseGroupsType,
  onSuccess: () => void,
  getSelectedShares: any,
  getCurrentDetails: () => GroupDetailsType,
  getSuccessStatus: () => boolean,
  settleExpense: Promise<() => void>,
  goNext: () => void,
  close: () => void,
  secondAction: () => void,
};
const SliderFooter = React.forwardRef((props: SliderFooterProps, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [isRefreshed, setRefreshed] = React.useState(true);
  const [buttonStatus, setButtonStatus] = React.useState({
    firstPage: true,
    secondPage: true,
    thirdPage: false,
  });
  React.useImperativeHandle(ref, () => ({
    updateButtons: updateButtons,
    RefreshSetter: RefreshSetter,
  }));
  const updateButtons = () => {
    const buttonStatus = {...buttonStatus};
    if (props.activeStep === 0) {
      if (
        props.getSelectedShares().length > 0 &&
        buttonStatus.firstPage !== false
      ) {
        buttonStatus.firstPage = false;
      } else if (
        props.getSelectedShares().length === 0 ||
        buttonStatus.firstPage === false
      ) {
        buttonStatus.firstPage = false;
      }
    }

    if (props.activeStep == 1) {
      if (
        props.getSelectedShares().length > 0 &&
        buttonStatus.secondPage !== false
      ) {
        buttonStatus.secondPage = false;
      } else if (
        props.getSelectedShares().length === 0 ||
        buttonStatus.secondPage === false
      ) {
        buttonStatus.secondPage = false;
      }
    }

    setButtonStatus(buttonStatus);
  };
  const RefreshSetter = (state: boolean) => {
    setRefreshed(state);
  };

  if (props.activeStep === 0) {
    return (
      <View
        {...getTestId('View.c808edf6-6203-42c5-a32d-e3dab86bca6c')}
        style={{
          paddingBottom: 20,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          type={'primary'}
          label={t('expenses.continue')}
          style={{marginBottom: 20}}
          action={() => {
            if (props.getSelectedShares().length !== 0) {
              props.goNext();
            }
          }}
          disabled={props.getSelectedShares().length === 0}
        />
      </View>
    );
  } else if (props.activeStep === 1) {
    return (
      <View
        {...getTestId('View.d0451a49-d16d-41fc-8baf-253ef531bfc3')}
        style={{
          paddingBottom: 20,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          type={'primary'}
          label={t('expenses.settleConfirmButt')}
          style={{marginBottom: 20}}
          action={async () => {
            if (
              props.getSelectedShares() !== null &&
              props.getSelectedShares()?.length > 0
            ) {
              await props.settleExpense();
            }
          }}
          disabled={buttonStatus.secondPage}
        />
      </View>
    );
  } else if (props.activeStep === 3) {
    if (isRefreshed) {
      return (
        <View
          {...getTestId('View.eb0b0ef3-5f88-4123-9990-11d4895c9f62')}
          style={{padding: AppStylesV2.page_padding}}>
          <Button label={t('expenses.refresh')} action={props.secondAction} />
        </View>
      );
    }

    return (
      <View
        {...getTestId('View.ed724a49-6cf8-4416-8b9c-a7395e85aeb7')}
        style={{padding: AppStylesV2.page_padding}}>
        <Button label={t('expenses.done')} action={props.secondAction} />
      </View>
    );
  }
  return null;
});
type ResultProps = {};

const Result = (props: ResultProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch;
  const [settledList, setSettledList] = React.useState();
  const multiStepContext =
    React.useContext<SattleGroupExpenssSliderType>(MultiStepFlowContext);
  const isPaymentPending = React.useRef(false);
  React.useEffect(() => {
    refreshingAmount();
    multiStepContext.setSuccessAction(refreshingAmount);
  }, []);
  const returnedMessage = () => {
    if (isPaymentPending.current) {
      return t('expenses.messages.pendingResultPaymnet', {
        amount: `${Util.Functions.MoneyFormat(
          multiStepContext.total.current
        )} ${t('general.currencies.sar')}`,
      });
    }
    return t('expenses.messages.executeSuccessMessage', {
      amount: `${Util.Functions.MoneyFormat(
        multiStepContext.total.current
      )} ${t('general.currencies.sar')}`,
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
        isPaymentPending.current = true;
        multiStepContext.setSuccessAction(multiStepContext.closeSlider);
        multiStepContext.footerButtonRef.current.RefreshSetter(false);
      }

      return;
    } catch (e) {
      console.error('refreshingAmount', e);
    }
  };

  return (
    <View {...getTestId('View.74641e0b-86c0-46d7-9eee-ae2c88a608f8')}>
      <View
        {...getTestId('View.d3a39d7c-7782-4355-a15d-5806d432b39f')}
        style={{paddingTop: 100}}>
        <SuccessNewContainer
          {...getTestId(
            'SuccessNewContainer.d2dc12c6-56ad-4ec3-a20c-5673973ab53b'
          )}
          style={{paddingTop: 0, marginTop: 0}}
          message={returnedMessage()}
          title={t('expenses.thankYou')}>
          <ListView
            {...getTestId('ListView.01f81957-ddcd-4c56-9a04-27062cfcb945')}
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
                  'Item.36021740-5b93-49cd-96d3-a5e615b1b0b0' +
                    componentParams.index
                )}
                {...componentParams.item}
              />
            )}
          />
        </SuccessNewContainer>
        <PageSpace
          {...getTestId('PageSpace.d22a90ba-2bdf-48a7-94fe-29317caf1a6e')}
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
            {...getTestId('Text.c3e152e7-5335-4fac-9c8f-ff1b9f952300')}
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
            {...getTestId('Text.24ab6015-9e56-4277-9ae5-ef60129e33ed')}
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
            {...getTestId('Text.296a1264-8409-4a11-9e52-2db24bd82803')}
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
      }}>
      <View
        {...getTestId('View.8768ecd9-b9e5-48e1-bf2e-7ede8cd5ad82')}
        style={{alignItems: 'center', flexDirection: 'row'}}>
        <CircleIconView
          {...getTestId('CircleIconView.e6d4946c-8e24-4a86-b7ec-7e1f86b88e3d')}
          type={'text'}
          icon={{color: AppStylesV2.content_inverted}}
          size={50}
          ratio={0.5}
          withUrPayLogo={props.partyId !== undefined}
          bg={Util.Functions.GetNameBgColor(returnedNikeName)}
          label={returnedNikeName}
        />
        <View
          {...getTestId('View.4f030ffd-d06b-49e0-bcf1-642f76131a5b')}
          style={{
            flex: 1,
            flexDirection: 'column',
            marginStart: 10,
            paddingEnd: 20,
          }}>
          <Text
            {...getTestId('Text.cd8965d7-b2aa-49b5-837e-d6b4cfb58d8c')}
            size={5}
            numberOfLines={1}
            weight={'regular'}
            style={{color: AppStylesV2.primary_600}}>
            {returnedNikeName}
          </Text>
          <Text
            {...getTestId('Text.7cb325fb-43bc-4481-85fd-75c6379ca4ad')}
            color={AppStylesV2.content_paragraph}
            size={1}
            numberOfLines={1}
            weight={'regular'}>
            {Util.Functions.MoneyFormat(props.amount) + ' ' + 'SAR'}
          </Text>
        </View>
        <View
          {...getTestId('View.b0ef18df-c5ec-407c-853b-db40c902f0c7')}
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
