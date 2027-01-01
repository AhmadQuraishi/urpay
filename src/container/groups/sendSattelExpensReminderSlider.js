// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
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
import {useDispatch} from 'react-redux';

import {ExpenseType, ShareType} from './sattleGroupExpenssSlider';
import {SetToast} from 'urpay/redux/redux.actions';
import {SendReminderExpenseSelector} from './sendSattleExpeneReminderSelector';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import type {
  GetUserExpenseGroupBalanceDetailsItem,
  GetUserExpenseGroupsType,
} from '../../features/Qatta/api/splitwise.types';
import type {GroupDetailsType} from './expandGroupSlider.type';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  expense: ExpenseType[],
  onSuccess: () => void,
  getSelectedGroup: () => GetUserExpenseGroupsType,
  getCurrentDetails: () => GroupDetailsType,
};
export type SendSattleGroupExpenseSliderContext = {
  activeStepSetter: (step: number) => void,
  titleSetter: (title: string) => void,
  expenses: ExpenseType[],
  updateSelectedShare: (share: ShareType) => void,
  selectedShares: GetUserExpenseGroupBalanceDetailsItem[],
  isElementSelected: (share: GetUserExpenseGroupBalanceDetailsItem) => boolean,
  getCurrentDetails: () => GroupDetailsType,
};
let SendSattleGroupExpenseSlider = (props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [activeStep, setActiveStep] = React.useState(0);
  const [title, setTitle] = React.useState(
    props?.getCurrentDetails()?.groupName
  );
  const buttonRef = React.useRef();
  const selectedShares = React.useRef<GetUserExpenseGroupBalanceDetailsItem[]>(
    []
  );
  const [isSendingReminder, setIsSendingReminder] = React.useState(false);
  const getSelectedShares = () => {
    return selectedShares.current;
  };
  const dispatch = useDispatch();

  const stepSetter = (step: number) => {
    setActiveStep(step);
  };
  const titleSetter = (name: string) => {
    setTitle(name);
  };

  const goBack = () => {
    if (activeStep <= 0) {
      return;
    }
    setActiveStep((pre) => pre - 1);
  };
  const onClose = () => {
    selectedShares.current = [];
    setActiveStep(0);
  };
  const activeStepSetter = (page: number) => {
    setActiveStep(page);
  };
  const goNext = () => {
    setActiveStep((pre) => pre + 1);
  };

  const updateButtons = (condition: boolean) => {
    buttonRef.current.updateButtons(condition);
  };
  const sendReminder = async () => {
    setIsSendingReminder(true);
    try {
      const sendReminderResponse =
        await API.API_Calls.Splitwise.sendExpenseReminder({
          groupId: props.getSelectedGroup().groupId,
          expenseSharesList: selectedShares.current.map(
            (element: GetUserExpenseGroupBalanceDetailsItem) => {
              return {
                owesAmount: element.netResultAmount,
                userOwesPartyId: element.secondPartyId,
                userOwesToPartyId: element.firstPartyId,
                owesAmountCurrency: 'SAR',
                userOwesMobileNumber: element.secondMobile,
              };
            }
          ),
        });

      if (sendReminderResponse.withError === true) {
        dispatch(
          SetToast(
            API.getErrorMessage(sendReminderResponse.errorCode),
            'danger'
          )
        );
        return;
      }
      goNext();
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
    } finally {
      setIsSendingReminder(false);
    }
  };

  const updateSelectedShare = (
    share: GetUserExpenseGroupBalanceDetailsItem
  ) => {
    const foundShare = isElementSelected(share);
    if (!foundShare) {
      selectedShares.current.push(share);
    } else {
      const newShares = selectedShares.current.filter(
        (element: GetUserExpenseGroupBalanceDetailsItem) => {
          return element.secondPartyId !== share.secondPartyId;
        }
      );
      selectedShares.current = newShares;
    }
    updateButtons();
  };
  const isElementSelected = (share: GetUserExpenseGroupBalanceDetailsItem) => {
    const foundShare = selectedShares.current.find(
      (element: GetUserExpenseGroupBalanceDetailsItem) => {
        return (
          element.secondPartyId === share.secondPartyId ||
          element.secondMobile === share.secondMobile
        );
      }
    );
    return foundShare !== undefined;
  };

  const titleRenderer = () => {
    if (activeStep === 0) {
      return t('expenses.sendReminder');
    } else {
      return '';
    }
  };
  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.65687869-e372-494a-b973-d54d68810d09')}
      ref={ref}
      alwaysRendered={false}
      biggerHeader={true}
      withTopPadding={false}
      onClose={onClose}
      Icon={'ArrowDownWithLine'}
      withPaddingBottom={false}
      footerComponent={
        <SliderFooter
          {...getTestId('SliderFooter.2ff02c54-7406-41fb-b0d9-9058b437cbbb')}
          ref={buttonRef}
          onSuccess={props.onSuccess}
          fireChangeableAction={sendReminder}
          activeStep={activeStep}
          getSelectedShares={getSelectedShares}
          isSubmitting={isSendingReminder}
        />
      }
      style={{backgroundColor: AppStylesV2.background_light}}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.97dd2c0b-9303-4fdc-99a8-ae9ec429ef02')}
        title={titleRenderer()}
      />
      <MultiStepFlow
        {...getTestId('MultiStepFlow.1e3db2cf-f1bf-4bf2-b544-8803dccfd0b7')}
        activeStep={activeStep}
        keepComponentIndex={[0]}
        slideOnStart={false}
        states={{
          activeStepSetter: activeStepSetter,
          titleSetter: titleSetter,
          selectedShares: selectedShares.current,
          isElementSelected: isElementSelected,
          updateSelectedShare: updateSelectedShare,
          getCurrentDetails: props.getCurrentDetails,
        }}>
        <SendReminderExpenseSelector
          {...getTestId(
            'SendReminderExpenseSelector.fb5d20b2-d6f8-4c74-ba45-92361a3b72b1'
          )}
        />
        <SendSattelExpenseReminderSuccessPage
          {...getTestId(
            'SendSattelExpenseReminderSuccessPage.6934f679-0204-4a26-98c8-ee082e2666e7'
          )}
        />
      </MultiStepFlow>
    </SliderModalV2>
  );
};
SendSattleGroupExpenseSlider = React.forwardRef<Props>(
  SendSattleGroupExpenseSlider
);
export {SendSattleGroupExpenseSlider};

type SendSattelExpenseReminderSuccessPageProps = {
  amount: number,
};

const SendSattelExpenseReminderSuccessPage = React.memo(
  (props: SendSattelExpenseReminderSuccessPageProps) => {
    const {t} = useTranslation();
    const MultiStepContext: SendSattleGroupExpenseSliderContext =
      React.useContext(MultiStepFlowContext);
    const returnedMessage = () => {
      return t('expenses.messages.successSendReminder');
    };
    let total = 0;
    MultiStepContext.selectedShares.forEach(
      (element: GetUserExpenseGroupBalanceDetailsItem) => {
        total += element.netResultAmount;
      }
    );

    return (
      <View
        {...getTestId('View.032faa21-656f-4754-b70e-83223b4e79a4')}
        style={{paddingTop: 100}}>
        <SuccessNewContainer
          {...getTestId(
            'SuccessNewContainer.469a3771-bdcf-47e1-a0eb-4493c701fc8f'
          )}
          style={{paddingTop: 0, marginTop: 0}}
          message={returnedMessage()}
          title={`${total.toFixed(2)} ${t(
            `general.currencies.${MultiStepContext.getCurrentDetails().groupBalanceDetails.groupCurrency.toLocaleLowerCase()}`
          )}`}
        />
        <PageSpace
          {...getTestId('PageSpace.9e741c21-0237-4122-b72f-0211bc4adbfa')}
        />
      </View>
    );
  }
);

type SliderFooterProps = {
  activeStep: number,
  openSettleExpense: () => void,
  openSendReminder: () => void,
  fireChangeableAction: () => void,
  getSelectedGroup: () => GetUserExpenseGroupsType,
  onSuccess: () => void,
  getSelectedShares: any,
  isSubmitting: boolean,
};

const SliderFooter = React.forwardRef((props: SliderFooterProps, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [buttonStatus, setButtonStatus] = React.useState(true);
  React.useImperativeHandle(ref, () => ({
    updateButtons: updateButtons,
  }));
  const updateButtons = (thirdPageCondition: boolean) => {
    if (props.activeStep === 0) {
      const updateState = buttonStatus;
      if (props.getSelectedShares().length > 0) {
        setButtonStatus(false);
      }
    }
    //
  };

  if (props.activeStep !== 1) {
    return (
      <View
        {...getTestId('View.d8230a52-b3cd-47c7-8a9c-e2605d3366fd')}
        style={{
          paddingBottom: 20,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          type={'primary'}
          label={t('expenses.sendReminder')}
          style={{marginBottom: 20}}
          action={async () => {
            await props.fireChangeableAction();
          }}
          disabled={buttonStatus}
          loading={props.isSubmitting}
        />
      </View>
    );
  } else {
    return (
      <View
        {...getTestId('View.42c7a5e9-eddd-483e-bde0-9319458e0936')}
        style={{
          paddingBottom: 20,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          type={'primary'}
          label={t('expenses.done')}
          style={{marginBottom: 20}}
          action={() => {
            props.onSuccess();
          }}
        />
      </View>
    );
  }
});
