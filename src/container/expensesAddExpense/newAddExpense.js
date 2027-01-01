//@flow

import getTestId from 'urpay/utils/getTestId';
import type {GetUserGroupExpenseSharesListItem} from '../../features/Qatta/api/splitwise.types';
import React from 'react';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import {View} from 'react-native';
import Text from '../../components/Text';
import {
  MultiStepFlow,
  MultiStepFlowContext,
} from '../../components/MultiStepFlow/multiStepFlow';
import {AddExpenseEnterAmount} from './addExpenseEnterAmount';
import {AddExpenseSplitShares} from './newAddExpenseSplitShares';
import {AddExpenseConfirmation} from './addExpenseConfirmation';
import {AddExpenseResult} from './addExpenseResult';
import {Loader} from '../../components/Loader';
import {useTranslation} from 'react-i18next';

import {useDispatch, useSelector} from 'react-redux';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import Button from '../../components/ButtonV2';
import {ExpensesContactsPageContext} from './newAddExpenseAddContacts';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {GetUserGroupExpenseSharesListExpenseItem} from '../../features/Qatta/api/splitwise.types';
import {
  getUserMobile,
  getUserShowingNameBasedOnLang,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  initialStep?: number,
  selectedGroupId?: string,
  transactionDetails?: {},
  refresh?: () => {},
  expense: GetUserGroupExpenseSharesListExpenseItem & {isEdit?: boolean},
  onSuccess: () => {},
};

export type GlobalState = {
  activeStep: number,
  expense: GetUserGroupExpenseSharesListExpenseItem,
  participants: any,
  totalAmount: number,
  setActiveStep: (step: number) => void,
  selectedGroupID: string,
  expenseAmount: number,
  expenseName: string,
  expenseCurrency: string,
  expenseSplitMethod: 'EQUALLY' | 'MANUALLY' | 'PERCENTAGE' | 'SHARES',
  expenseCreatedByMobileNumber: string,
  expenseCreatedByWalletNumber: string,
  expensePaidByPartyMobile: string,
  expenseTransactionId: string,
  allGroupMembers: any[],
  shareList: any,
};

export type AddExpenseContextType2 = {
  config: GlobalState,
  setConfig: (config: Partial<GlobalState>) => void,
  updateGroupMember: (item: any) => void,
  isItemInGroup: (item: any) => void,
  scrollToTop: () => void,
  getInitialNewContacts: () => any,
  updateFromGroupMembers: () => void,
  resetContacts: () => void,
};

export const AddExpense: * = React.forwardRef((props: Props, ref): * => {
  const {AppStylesV2} = useTheme();
  const userMobile = useSelector(getUserMobile);
  const wallets = useSelector(getUserWallets);
  const showingNameBasedOnLang = useSelector(getUserShowingNameBasedOnLang);
  const form = React.useRef();
  const isSucceded = React.useRef();
  const initialConfig = {
    activeStep: props.initialStep || 0,
    expense: props.expense || null,
    participants: {},
    totalAmount: props.transactionDetails?.amount || props?.expense?.amount,
    selectedGroupID: props?.selectedGroupId || '1',
    expenseAmount: props.transactionDetails?.amount || props?.expense?.amount,
    expenseName:
      props.transactionDetails?.merchantName ||
      props?.expense?.expenseName ||
      '',
    expenseCurrency: 'SAR',
    expenseSplitMethod: props?.expense?.expenseSplitMethod || 'EQUALLY',
    expensePaidByPartyMobile:
      props?.expense?.expensePaidByPartyMobile || userMobile,
    expenseCreatedByWalletNumber: wallets[0].id,
    expenseTransactionId: props.transactionDetails?.id,
    allGroupMembers: undefined,
    shareList: [],
  };

  const [config, setConfig] = React.useState<GlobalState>(initialConfig);
  const dispatch = useDispatch();
  const footerRef = React.useRef();
  const {t} = useTranslation();
  const modalRef = React.useRef();
  const participants = React.useRef({});
  const allGroupMembers = React.useRef({group: undefined, id: undefined});
  const SliderOpened = React.useRef(false);
  React.useEffect(() => {
    if (SliderOpened.current) {
      SliderOpened.current = true;
    } else {
      scrollToTop();
    }
  }, [config.activeStep]);

  React.useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));
  const configSetter = (newConf: Partial<GlobalState>) => {
    setConfig((pre) => ({...pre, ...newConf}));
  };
  const configSetterWithNewContacts = (newConf: Partial<GlobalState>) => {
    configSetter(newConf);
    participants.current = newConf.participants;
  };
  const updateGroupMember = (item: any) => {
    if (participants.current[item.mobile] === undefined) {
      if (Object.keys(participants.current).length === 0) {
        footerRef.current.enable();
      }
      participants.current[item.mobile] = item;
    } else {
      let newParticipants = participants.current;
      delete newParticipants[item.mobile];
      participants.current = newParticipants;
      if (Object.keys(participants.current).length === 0) {
        footerRef.current.enable(false);
      }
    }
  };

  const mapUserToShareUser = (user: any) => {
    return {
      mobile: user.mobile,
      fullName: user.nickName,
      partyId: user.userPartyId,
      isURPay: user.userPartyId !== undefined,
    };
  };

  const resetContacts = () => {
    participants.current = {};
    allGroupMembers.current = {group: undefined, id: undefined};
    footerRef.current.enable(false);
  };
  const updateFromGroupMembers = (group: {list: any[], groupId: string}) => {
    let newParticipants = {};

    group.list.forEach((element) => {
      newParticipants[element.mobile] = mapUserToShareUser(element);
    });
    allGroupMembers.current.group = group.list.map((element) =>
      mapUserToShareUser(element)
    );
    participants.current = newParticipants;
    allGroupMembers.current.id = group.groupId;
    if (Object.keys(participants.current).length !== 0) {
      footerRef.current.enable();
    }
  };
  const setGroupMembers = () => {
    const page = config.expenseTransactionId !== undefined ? 2 : 1;
    if (allGroupMembers.current.id !== undefined) {
      return configSetterWithNewContacts({
        allGroupMembers: allGroupMembers.current.group,
        participants: participants.current,
        selectedGroupID: allGroupMembers.current.id,
        activeStep: page,
      });
    } else if (props?.expense?.expenseId === undefined) {
      participants.current[userMobile] = {
        fullName: showingNameBasedOnLang,
        mobile: userMobile,
        isURPay: true,
      };
      return configSetterWithNewContacts({
        participants: participants.current,
        activeStep: page,
      });
    }
  };

  const isItemInGroup = (item: any) => {
    return participants.current[item.mobile] !== undefined;
  };

  const close = () => {
    if (typeof props.refresh === 'function') {
      props.refresh();
    }
    modalRef.current.close();
  };
  const open = () => {
    if (props.selectedGroupId) {
      getGroupMembers(props.selectedGroupId);
    }
    modalRef.current.open('top');
  };
  const scrollToTop = () => {
    return modalRef.current.scrollTop();
  };
  const getShares = async () => {
    try {
      const expenses =
        await API.API_Calls.Splitwise.getUserGroupExpenseSharesList({
          groupId: props.selectedGroupId,
          expenseId: props.expense.id,
          expenseSharesStatus: 'ALL',
          outputType: 'WITH_SHARES',
        });
      if (expenses.withError === true) {
        dispatch(SetToast(API.getErrorMessage(expenses.errorCode), 'danger'));
        return;
      }
      const listOfShares = expenses.expenses[0].shares;
      return listOfShares;
    } catch (e) {
      console.error(e);
    }
  };
  const getGroupMembers = async (selectedGroupId) => {
    try {
      const response = await API.API_Calls.Splitwise.getExpenseGroupMembers({
        groupId: selectedGroupId,
        memberStatus: 'ALL',
        leaveFlag: false,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      let membersList;
      if (props?.expense?.id !== undefined) {
        var shares = await getShares();
        if (shares === undefined) {
          return;
        }
        membersList = response.groupMembersList.filter((element, index) => {
          const share = shares.find((innerElement) => {
            return innerElement.sharePartyId === element.userPartyId;
          });
          // include the user if e is the one who paid element.mobile === userMobile
          return (
            share !== undefined ||
            element.mobile === props?.expense.expenseCreatedByMobileNumber
          );
        });
      } else {
        membersList = response.groupMembersList;
      }

      const participants = {};
      membersList.forEach(
        (element, index) =>
          (participants[element.mobile] = mapUserToShareUser(element))
      );
      const allGroupMembers = response.groupMembersList.map((element) =>
        mapUserToShareUser(element)
      );
      configSetter({
        participants: participants,
        selectedGroupID: selectedGroupId,
        allGroupMembers: allGroupMembers,
      });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const showBackOption = () => {
    if (config.activeStep === 3 || config.activeStep === 5) {
      return false;
    }
    if (
      (config.activeStep === 4 || config.activeStep === 1) &&
      config.selectedGroupID != 1
    ) {
      return false;
    }

    return true;
  };

  const getHeaderTitle = () => {
    switch (config.activeStep) {
      case 1:
        return t('expenses.enterAmount');
        break;
      case 4:
        return t('expenses.confirmation');
        break;
      default:
        return '';
        break;
    }
  };

  const getAmountByMethod = () => {
    if (props.expense.expenseSplitMethod === 'PERCENTAGE') {
      return 'sharePercentage';
    } else if (props.expense.expenseSplitMethod === 'SHARES') {
      return 'shareSharesNumber';
    }
    return 'shareAmount';
  };
  const mapOuterShareToShare = (user: GetUserGroupExpenseSharesListItem) => {
    return {
      shareSharesNumber: user.shareSharesNumber,
      amount: user[getAmountByMethod()].toString(),
      mobile: user.sharePartyMobile,
      shareAmount: user.shareAmount,
      isURPay: user.sharePartyId !== undefined,
      sharePartyId: user.sharePartyId,
      fullName: user.sharePartyNickname,
    };
  };

  const initialExpenseSplitRefSetter = () => {
    // reset expense
    let method = 'EQUALLY';
    let participants = {};
    if (props.selectedGroupId !== '1') {
      return;
    }
    if (
      props?.expense?.expenseSplitMethod === undefined &&
      Object.keys(config.participants).length !== 0
    ) {
      participants = {};
      method = 'EQUALLY';
    }
    method = props?.expense?.expenseSplitMethod;
    props?.expense?.shares?.forEach((element) => {
      participants[element.sharePartyMobile] = mapOuterShareToShare(element);
    });

    configSetter({participants, expenseSplitMethod: method});
  };
  const getHeaderMessage = () => {
    switch (config.activeStep) {
      case 4:
        return t('expenses.messages.confirmAmount');
      default:
        return '';
    }
  };
  const onClose = () => {
    participants.current = {};
    SliderOpened.current = false;
    setConfig(initialConfig);
  };
  const getInitialNewContacts = () => {
    return Object.values(participants.current).filter(
      (element) => element.newContact
    );
  };
  const handleBack = () => {
    // DO NOT REPLACE ==  WITH ===

    if (config.activeStep === 0) {
      close();
    } else {
      if (config.activeStep === 2) {
        if (props.transactionDetails) {
          configSetter({activeStep: 0});
          return;
        } else {
          const newState = form.current.getCutrrentPartcicpent();
          configSetterWithNewContacts({
            activeStep: config.activeStep - 1,
            ...newState,
          });
          return;
        }
      } else if (config.activeStep === 4 && config.selectedGroupID == 1) {
        return configSetter({
          activeStep: 2,
        });
      }

      configSetter({activeStep: config.activeStep - 1});
    }
  };

  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.afa64b21-f1bd-4e8f-a5d3-361769445379')}
        ref={modalRef}
        onOpened={initialExpenseSplitRefSetter}
        onClose={onClose}
        biggerHeader={true}
        avoidKeyboard={false}
        alwaysRendered={false}
        footerComponent={() => (
          <Footer
            {...getTestId('Footer.5d08cfc2-b07c-4540-9dbf-5a6c7fb3e31b')}
            ref={footerRef}
            activeStep={config.activeStep}
            action={setGroupMembers}
          />
        )}
        style={{
          backgroundColor: AppStylesV2.background_light,
        }}
        withBack={true}
        backAction={handleBack}>
        <SliderModalTitle
          {...getTestId(
            'SliderModalTitle.8465b22d-8568-48f5-b354-abf62e343f59'
          )}
          title={getHeaderTitle()}
          icon={
            showBackOption()
              ? {
                  onPress: handleBack,
                  size: 15,
                  color: AppStylesV2.secondary_yellow,
                  name: 'Back',
                }
              : null
          }
        />

        {config.activeStep !== 2 && (
          <View
            {...getTestId('View.10ea0d74-6ba6-41a6-8a40-44a84649d09b')}
            style={{marginHorizontal: 40, marginVertical: 20}}>
            <Text
              {...getTestId('Text.df4548a8-b53c-491f-8328-960c357e0bfd')}
              size={8}
              style={{textAlign: 'center'}}
              color={AppStylesV2.content_paragraph}>
              {getHeaderMessage()}
            </Text>
          </View>
        )}
        <MultiStepFlow
          {...getTestId('MultiStepFlow.be24bbbc-4354-481d-aa7f-2c43ff33779a')}
          activeStep={config.activeStep}
          states={{
            config,
            setConfig: configSetter,
            updateGroupMember: updateGroupMember,
            isItemInGroup: isItemInGroup,
            scrollToTop: scrollToTop,
            close: close,
            isSucceded: isSucceded,
            resetContacts: resetContacts,
            getInitialNewContacts: getInitialNewContacts,
            updateFromGroupMembers: updateFromGroupMembers,
          }}>
          <ExpensesContactsPageContext
            {...getTestId(
              'ExpensesContactsPageContext.1cc635da-7663-436e-8712-3b526ce6df3e'
            )}
            withTabs={!config.expenseTransactionId ? false : true}
          />
          <AddExpenseEnterAmount
            {...getTestId(
              'AddExpenseEnterAmount.347846d0-057f-4881-bb60-79b31bd5491f'
            )}
          />
          <AddExpenseSplitShares
            {...getTestId(
              'AddExpenseSplitShares.bb9a5671-78ee-485c-ad21-8c998e55e94b'
            )}
            ref={form}
          />
          <SendReminderPage
            {...getTestId(
              'SendReminderPage.7293de74-5c27-46dd-a33a-9241ce9eba5e'
            )}
          />
          <AddExpenseConfirmation
            {...getTestId(
              'AddExpenseConfirmation.594cde8e-e9a7-491e-8274-a3fe5b0ab3ba'
            )}
          />
          <AddExpenseResult
            {...getTestId(
              'AddExpenseResult.d16d122c-3504-4e44-b288-57c271c86c41'
            )}
          />
        </MultiStepFlow>
      </SliderModalV2>
      <Loader
        {...getTestId('Loader.3411b72c-5480-48be-99e6-7adfd18c2f9d')}
        visible={false}
      />
    </>
  );
});

const SendReminderPage = () => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const userMobile = useSelector(getUserMobile);
  const multiStepContext =
    React.useContext<AddExpenseContextType2>(MultiStepFlowContext);
  return (
    <View
      {...getTestId('View.91042a8f-b190-4387-befc-783c0c5f7020')}
      style={{
        height: AppStylesV2.modalHeight * 0.7,
        justifyContent: 'space-between',
        marginTop: 60,
      }}>
      <SuccessNewContainer
        {...getTestId(
          'SuccessNewContainer.d9ff37ad-f814-4233-8c6d-444dcd79fe2b'
        )}
        message={
          multiStepContext.config.expense?.isEditable
            ? t('expenses.messages.qattaEditedDescription')
            : t('expenses.messages.paymentRequestMsg')
        }
        title={
          multiStepContext.config.expense?.isEditable
            ? t('expenses.qattaEditedTitle')
            : t('expenses.expenseCreated')
        }
      />
      {multiStepContext.config.expensePaidByPartyMobile === userMobile ? (
        <View
          {...getTestId('View.e71b51b5-1631-4200-b4d3-941b4ef78803')}
          style={{alignItems: 'center'}}>
          <Button
            label={t('expenses.sendRequest')}
            action={() => {
              multiStepContext.setConfig({activeStep: 4});
            }}
            style={{width: '90%'}}
          />
          <Button
            label={t('expenses.later')}
            action={() => {
              multiStepContext.close();
            }}
            type={'tertiary'}
            style={{width: '90%', marginTop: AppStylesV2.page_padding}}
          />
        </View>
      ) : (
        <View
          {...getTestId('View.d1d14376-b7b9-403c-a4d2-2e146e94229e')}
          style={{alignItems: 'center'}}>
          <Button
            label={t('expenses.done')}
            action={() => {
              multiStepContext.close();
            }}
            style={{width: '90%'}}
          />
        </View>
      )}
    </View>
  );
};

type FooterProps = {
  activeStep: number,
  action: () => void,
};

const Footer = React.forwardRef((props: FooterProps, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [disabled, setDisabled] = React.useState({
    disabled: true,
    loading: false,
  });

  const enable = (status: boolean = true) => {
    setDisabled((pre) => ({...pre, disabled: !status}));
  };

  const setLoading = (status: boolean = true) => {
    return setDisabled({disabled: status, loading: status});
  };

  React.useImperativeHandle(ref, () => ({
    enable: enable,
    setLoading: setLoading,
  }));

  if (props.activeStep === 0) {
    return (
      <View
        {...getTestId('View.97b0fd43-f5d7-4dfb-a0f6-7940ce0bd7fd')}
        style={{
          paddingBottom: 20,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          type={'primary'}
          label={t('splitBill.next')}
          disabled={disabled.disabled}
          loading={disabled.loading}
          style={{marginBottom: 20}}
          action={() => {
            props.action();
          }}
        />
      </View>
    );
  } else {
    return null;
  }
});
