// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';
import {GroupType} from './expandGroupSlider.type';
import Button from '../../components/ButtonV2';
import {GroupMembersList} from './groupMembers';
import {GroupDetails} from './groupDetails';
import {SattleGroupExpenseSlider} from './sattleGroupExpenssSlider';
import {SendSattleGroupExpenseSlider} from './sendSattelExpensReminderSlider';
import {GroupDetailsAddNewMember} from './addNewMemberToGroup';
import {AddNewNumberForm} from '../expenseAddGroupExpense/addNewNumberForm';
import API from '../../api';
import type {
  GetUserExpenseGroupBalanceDetailsItem,
  GetUserExpenseGroupBalanceDetailsResType,
  GetUserExpenseGroupsType,
  RequesterGroupMemberType,
} from '../../features/Qatta/api/splitwise.types';
import {SetToast} from 'urpay/redux/redux.actions';
import {GroupDetailsType} from './expandGroupSlider.type';
import {useDispatch} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  item: GroupType,
  updateGroupList: () => void,
  getSelectedGroup: () => GetUserExpenseGroupsType,
  expandSliderRef: any,
  onUpdate: () => void,
};

let GroupExpenseSlider = (props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [activeStep, setActiveStep] = React.useState(0);
  const [title, setTitle] = React.useState(' ');
  const settleRef = React.useRef();
  const sendReminderRef = React.useRef();
  const addNewContactRef = React.useRef();
  const actionRef = React.useRef(() => {});
  const buttonRef = React.useRef();
  const dispatch = useDispatch();
  const successRef = React.useRef(false);
  const groupDetails = React.useRef<GroupDetailsType>({
    groupBalanceDetails: props.getSelectedGroup(),
    settleList: [],
    sendReminderList: [],
  });
  const originalGroup = React.useRef([]);

  React.useEffect(() => {}, []);

  React.useImperativeHandle(ref, () => ({
    changeGroup: changeGroup,
  }));

  const changeGroup = (data) => {
    groupDetails.current = {
      groupBalanceDetails: data,
      settleList: [],
      sendReminderList: [],
    };
  };

  const detailsPage = React.useRef();
  React.useEffect(() => {
    if (typeof props?.Item?.id !== 'undefined') {
    }
  }, [props?.Item?.id]);
  const stepSetter = (step) => {
    setActiveStep(step);
  };

  const getCurrentDetails = (): GroupDetailsType => {
    return groupDetails.current;
  };

  const getGroupDetails =
    async (): GetUserExpenseGroupBalanceDetailsResType => {
      try {
        const groupDetailsInfo =
          await API.API_Calls.Splitwise.getUserExpenseGroupBalanceDetails({
            groupId: props.getSelectedGroup().groupId,
            recordType: 'ALL',
            allMembers: false,
          });
        if (groupDetailsInfo.withError == true) {
          dispatch(
            SetToast(API.getErrorMessage(groupDetailsInfo.errorCode), 'danger')
          );
        }
        return groupDetailsInfo.body;
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        console.error(e);
      }
    };

  const detailsSetter = async () => {
    let AllDetails: GetUserExpenseGroupBalanceDetailsResType =
      await getGroupDetails();
    const separatedList = SettlementListSeparator(AllDetails.balanceDetails);
    groupAmountDetailsSetter({
      groupBalanceDetails: AllDetails.requesterGroupMember,
      settleList: separatedList.settleList,
      sendReminderList: separatedList.sendReminderList,
    });
  };

  const groupAmountDetailsSetter = (details: {
    groupBalanceDetails: RequesterGroupMemberType,
    settleList: GetUserExpenseGroupBalanceDetailsItem[],
    sendReminderList: GetUserExpenseGroupBalanceDetailsItem[],
  }) => {
    groupDetails.current = {
      groupBalanceDetails: {
        ...groupDetails.current.groupBalanceDetails,
        groupBalanceAmount: details.groupBalanceDetails.groupBalanceAmount,
        groupBalanceAmountOwe:
          details.groupBalanceDetails.groupBalanceAmountOwe,
        groupBalanceAmountOwed:
          details.groupBalanceDetails.groupBalanceAmountOwed,
        groupBalanceStatus: details.groupBalanceDetails.groupBalanceStatus,
      },
      settleList: details.settleList,
      sendReminderList: details.sendReminderList,
    };
  };

  const SettlementListSeparator = (
    array: GetUserExpenseGroupBalanceDetailsItem[]
  ): {
    settleList: GetUserExpenseGroupBalanceDetailsItem[],
    sendReminderList: GetUserExpenseGroupBalanceDetailsItem[],
  } => {
    return array.reduce(
      (
        filteredListOfSettlement,
        settlement: GetUserExpenseGroupBalanceDetailsItem
      ) => {
        if (settlement.recordType === 'OWD') {
          filteredListOfSettlement.sendReminderList.push(settlement);
        } else if (settlement.recordType === 'OWS') {
          filteredListOfSettlement.settleList.push(settlement);
        }
        return filteredListOfSettlement;
      },
      {settleList: [], sendReminderList: []}
    );
  };

  const groupStatusUpdater = async () => {
    await groupAmountStatusUpdater();
    await updateDetailsPage();
    successRef.current = true;
  };

  const groupAmountStatusUpdater = async () => {
    await detailsSetter();
    updateButtons();
  };
  const updateDetailsPage = async () => {
    await detailsPage.current.updateDetailsPage();
  };

  const TitleSetter = (name) => {
    setTitle(name);
  };
  const goBack = () => {
    if (activeStep <= 0) {
      return;
    }
    setActiveStep((pre) => pre - 1);
  };
  const onClose = () => {
    if (successRef.current) {
      props.onUpdate();
    }
    setActiveStep(0);
  };
  const activeStepSetter = (page) => {
    setActiveStep(page);
  };

  const closeSendReminder = React.useCallback(() => {
    sendReminderRef.current.close();
  });
  const openSendReminder = React.useCallback(() => {
    sendReminderRef.current.open('top');
  });
  const openSettleExpense = React.useCallback(() => {
    settleRef.current.open('top');
  });

  const fireChangeableAction = React.useCallback(() => {
    actionRef.current();
  }, []);

  const updateButtons = (condition: boolean) => {
    buttonRef.current.updateButtons(condition);
  };

  const closeSendMoney = async (
    status: boolean,
    fromButton: boolean = false
  ) => {
    if (status) {
      await groupStatusUpdater();
    }
  };
  const openNewNumber = () => {
    addNewContactRef.current.open('top');
  };

  const setOriginalGroup = (group: Array<any>) => {
    originalGroup.current = group;
  };
  const isInOriginalGroup = (user: any) => {
    const newUser = originalGroup.current.find(
      (element) => element.mobile === user.mobile
    );
    return newUser !== undefined;
  };

  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.e1e01d3c-9c2f-4717-b805-4b21db109be9')}
        ref={props.expandSliderRef}
        alwaysRendered={false}
        withTopPadding={false}
        onClose={onClose}
        onOpened={groupAmountStatusUpdater}
        Icon={'ArrowDownWithLine'}
        withPaddingBottom={false}
        footerComponent={() => (
          <SliderFooter
            {...getTestId('SliderFooter.8dc1b2c1-dab7-488a-b7db-25ac81f8fdb6')}
            ref={buttonRef}
            openSendReminder={openSendReminder}
            openSettleExpense={openSettleExpense}
            fireChangeableAction={fireChangeableAction}
            activeStep={activeStep}
            getSelectedGroup={props.getSelectedGroup}
            getCurrentDetails={getCurrentDetails}
          />
        )}
        style={{backgroundColor: AppStylesV2.background_light}}>
        <MultiStepFlow
          {...getTestId('MultiStepFlow.2bc483d0-fb84-408e-9d70-0f8b2936f82b')}
          activeStep={activeStep}
          keepComponentIndex={[0]}
          slideOnStart={false}
          states={{
            activeStepSetter: activeStepSetter,
            TitleSetter: TitleSetter,
            item: props.getSelectedGroup(),
            action: actionRef,
            openNewNumber: openNewNumber,
            getGroups: props.updateGroupList,
            updateButtons: updateButtons,
            getSelectedGroup: props.getSelectedGroup,
            getCurrentDetails: getCurrentDetails,
            groupStatusUpdater: groupStatusUpdater,
            setOriginalGroup: setOriginalGroup,
            isInOriginalGroup: isInOriginalGroup,
          }}>
          <GroupDetails
            {...getTestId('GroupDetails.224a9638-9257-4656-be4d-8a406f9c9681')}
            ref={detailsPage}
            sliderRef={props.expandSliderRef}
          />
          <GroupMembersList
            {...getTestId(
              'GroupMembersList.7faf6d53-68cf-49fc-a3a3-2543c59a4f3a'
            )}
          />
          <GroupDetailsAddNewMember
            {...getTestId(
              'GroupDetailsAddNewMember.634aa875-fe38-4a40-bbc2-af4115adc893'
            )}
          />
        </MultiStepFlow>
      </SliderModalV2>
      <AddNewNumberForm
        {...getTestId('AddNewNumberForm.18956b62-c8b0-452f-9f24-0369f3a9a1d3')}
        onSuccess={() => addNewContactRef.current.close()}
        addNewMobileRef={addNewContactRef}
      />

      <SattleGroupExpenseSlider
        {...getTestId(
          'SattleGroupExpenseSlider.c4d4bb2e-899c-4366-b6b1-dddbdf6d1f29'
        )}
        ref={settleRef}
        onSuccess={closeSendMoney}
        getSelectedGroup={props.getSelectedGroup}
        groupStatusUpdater={groupStatusUpdater}
        getCurrentDetails={getCurrentDetails}
        close={() => settleRef.current.close()}
      />
      <SendSattleGroupExpenseSlider
        {...getTestId(
          'SendSattleGroupExpenseSlider.f13ea39c-8cfc-4635-9d2b-bbb7a4d6b822'
        )}
        ref={sendReminderRef}
        onSuccess={closeSendReminder}
        getSelectedGroup={props.getSelectedGroup}
        getCurrentDetails={getCurrentDetails}
      />
    </>
  );
};

GroupExpenseSlider = React.forwardRef<Props>(GroupExpenseSlider);
export {GroupExpenseSlider};

type SliderFooterProps = {
  activeStep: number,
  openSettleExpense: () => void,
  openSendReminder: () => void,
  fireChangeableAction: () => void,
  getSelectedGroup: () => GetUserExpenseGroupsType,
  getCurrentDetails: () => any,
};

const SliderFooter = React.forwardRef((props: SliderFooterProps, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [buttonStatus, setButtonStatus] = React.useState({
    first: true,
    second: true,
  });
  React.useImperativeHandle(ref, () => ({
    updateButtons: updateButtons,
  }));
  const updateButtons = (thirdPageCondition: boolean) => {
    if (props.activeStep === 0) {
      const item = props.getCurrentDetails().groupBalanceDetails;

      const updateState = {...buttonStatus};
      if (props.getCurrentDetails().settleList?.length > 0) {
        updateState.first = false;
      } else {
        updateState.first = true;
      }

      if (props.getCurrentDetails().sendReminderList?.length > 0) {
        updateState.second = false;
      } else {
        updateState.second = true;
      }
      setButtonStatus(updateState);
    }
    //
    else if (
      props.activeStep == 2 &&
      thirdPageCondition != buttonStatus.first
    ) {
      setButtonStatus((pre) => ({...pre, first: false}));
    }
  };

  if (props.activeStep === 0) {
    return (
      <View
        {...getTestId('View.be17f92d-425d-4606-869f-328b0b1a37c8')}
        style={{
          paddingBottom: 20,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          type={'primary'}
          label={t('expenses.settleExpenses')}
          style={{marginBottom: 20}}
          icon={'Union2'}
          iconFill={AppStylesV2.secondary_yellow}
          action={() => {
            props.openSettleExpense();
          }}
          disabled={buttonStatus.first}
        />
        <Button
          type={'tertiary'}
          label={t('expenses.sendReminder')}
          icon={'Refresh'}
          iconFill={AppStylesV2.secondary_yellow}
          style={{marginBottom: 20}}
          action={() => {
            props.openSendReminder();
          }}
          disabled={buttonStatus.second}
        />
      </View>
    );
  } else if (props.activeStep === 2) {
    return (
      <View
        {...getTestId('View.15453b6e-ca9d-4b77-9fd9-3c6590a2b48f')}
        style={{
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          type={'primary'}
          label={t('expenses.addMembers')}
          style={{marginBottom: 20}}
          action={() => {
            props.fireChangeableAction();
          }}
          disabled={buttonStatus.first}
        />
      </View>
    );
  } else {
    return null;
  }
});
