//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {
  MultiStepFlow,
  MultiStepFlowContext,
} from '../../components/MultiStepFlow/multiStepFlow';
import {Util} from 'urpay/utils';

import {useDispatch, useSelector} from 'react-redux';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import Button from '../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import type {ExpenseType} from '../groups/sattleGroupExpenssSlider';
import type {
  GetUserGroupExpenseSharesListItem,
  GetUserGroupExpenseSharesListExpenseItem,
} from '../../features/Qatta/api/splitwise.types';
import {ListView} from '../../components/ListView';
import {ExpenseListEmptyListView} from '../expenseAddGroupExpense/expenssEptyView';
import Text from '../../components/Text';
import {CheckBox} from '../../components/Checkbox';
import Card from '../../components/Card';
import {CircleIconView} from '../../components/CircleIconView';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {Dashboard_HeaderText} from '../dashboard/headerText';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  expense: GetUserGroupExpenseSharesListExpenseItem,
};
type SendReminderIndividualExpenseSliderContext = {
  activeStepSetter: (step: number) => void,
  sendReminder: Promise<void>,
  expense: GetUserGroupExpenseSharesListExpenseItem,
  getReminderList: () => GetUserGroupExpenseSharesListItem[],
  handleElement: (item: GetUserGroupExpenseSharesListItem) => void,
  isElementInList: (item: GetUserGroupExpenseSharesListItem) => boolean,
  footerButtonRef: {
    current: {
      disableSetter: (state: boolean) => void,
      returnIsDisabled: () => boolean,
    },
  },
};
export const SendReminderIndividualExpense = React.forwardRef(
  (props: Props, ref) => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const dispatch = useDispatch();

    const [activeStep, setActiveStep] = React.useState(0);
    const reminderList: GetUserGroupExpenseSharesListItem[] = React.useRef([]);
    const footerButtonRef = React.useRef<{
      disableSetter: (state: boolean) => void,
      returnIsDisabled: () => boolean,
    }>();
    const activeStepSetter = (step: number) => {
      setActiveStep(step);
    };

    const sendReminder = async () => {
      try {
        const mappedFunction = reminderList.current.map(
          (element: GetUserGroupExpenseSharesListItem) => ({
            userOwesPartyId: element.sharePartyId,
            userOwesMobileNumber:
              element.sharePartyId === undefined
                ? element.sharePartyMobile
                : undefined,
            owesAmount: element.shareAmount,
            owesAmountCurrency: element.shareCurrency,
            userOwesToPartyId: element.payToPartyId,
            userOwesToMobileNumber: element.payToPartyMobile,
          })
        );

        const response = await API.API_Calls.Splitwise.sendExpenseReminder({
          groupId: props.expense.groupId,
          expenseId: props.expense.expenseId,
          expenseSharesList: mappedFunction,
        });
        if (response.withError === true) {
          return dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger')
          );
        }
        setActiveStep(1);
      } catch (e) {
        console.error(e);
      }
    };
    const handleElement = (item: GetUserGroupExpenseSharesListItem) => {
      if (isElementInList(item)) {
        removeElementFromList(item);
      } else {
        addToList(item);
      }
    };
    const addToList = (element: GetUserGroupExpenseSharesListItem) => {
      if (reminderList.current.length === 0) {
        footerButtonRef.current.disableSetter(false);
      }
      reminderList.current.push(element);
    };
    const isElementInList = (
      item: GetUserGroupExpenseSharesListItem
    ): boolean => {
      const foundItem = reminderList.current.find(
        (element: GetUserGroupExpenseSharesListItem) =>
          (element.sharePartyMobile === item.sharePartyMobile &&
            element.sharePartyMobile !== undefined) ||
          (element.sharePartyId === item.sharePartyId &&
            element.sharePartyId !== undefined)
      );
      return foundItem !== undefined;
    };

    const isEqualTo = (
      firtItem: GetUserGroupExpenseSharesListItem,
      secondItem: GetUserGroupExpenseSharesListItem
    ) => {
      let result = false;
      if (
        firtItem.sharePartyMobile !== secondItem.sharePartyMobile &&
        firtItem.sharePartyMobile !== undefined
      ) {
        result = true;
      } else if (
        firtItem.sharePartyId !== secondItem.sharePartyId &&
        firtItem.sharePartyId !== undefined
      ) {
        result = true;
      }

      return result;
    };

    const removeElementFromList = (item: GetUserGroupExpenseSharesListItem) => {
      reminderList.current = reminderList.current.filter(
        (element: GetUserGroupExpenseSharesListItem) => {
          return isEqualTo(element, item);
        }
      );

      if (reminderList.current.length === 0) {
        footerButtonRef.current.disableSetter(true);
      }
      return true;
    };

    const closeSlider = () => {
      ref.current.close();
    };
    const afterClose = () => {
      reminderList.current = [];
      setActiveStep(0);
    };
    const titleRenderer = () => {
      if (activeStep === 0) {
        return t('expenses.qattaReminder');
      }
      return null;
    };
    const getReminderList = () => {
      return reminderList.current;
    };
    return (
      <View {...getTestId('View.0ac6a2c1-d81c-4d0b-8411-8e22b5806243')}>
        <SliderModalV2
          {...getTestId('SliderModalV2.3493a2ec-5134-4195-be87-7850d892ef90')}
          style={{backgroundColor: AppStylesV2.background_light}}
          ref={ref}
          alwaysRendered={false}
          footerComponent={
            <Footer
              {...getTestId('Footer.701334de-063a-4230-921a-a5291aaa94f6')}
              step={activeStep}
              action={sendReminder}
              ref={footerButtonRef}
              closeSlider={closeSlider}
            />
          }
          biggerHeader={true}
          withTopPadding={false}
          onClose={afterClose}
          Icon={'ArrowDownWithLine'}
          withPaddingBottom={false}>
          <SliderModalTitle
            {...getTestId(
              'SliderModalTitle.2b2effc3-0f1c-4e28-8b25-44285547b1b8'
            )}
            title={titleRenderer()}
          />
          <MultiStepFlow
            {...getTestId('MultiStepFlow.e42ed4b6-5a77-4fc9-9230-59800c16437d')}
            states={{
              activeStepSetter: activeStepSetter,
              sendReminder: sendReminder,
              expense: props.expense,
              getReminderList: getReminderList,
              handleElement: handleElement,
              isElementInList: isElementInList,
              footerButtonRef: footerButtonRef,
            }}
            activeStep={activeStep}>
            <SendReminderExpenseSelector
              {...getTestId(
                'SendReminderExpenseSelector.f5dbb2c0-ba0b-4afd-be6b-e5c5e9327752'
              )}
            />

            <Result
              {...getTestId('Result.3a7f0c4f-4e0d-4be4-bbe3-89340371b9cb')}
            />
          </MultiStepFlow>
        </SliderModalV2>
      </View>
    );
  }
);

type ResultProps = {};
export const Result = React.forwardRef((props: ResultProps, ref) => {
  const {t} = useTranslation();
  const returnedMessage = () => {
    return t('expenses.messages.successSendReminder');
  };
  const multiStepContext =
    React.useContext<SendReminderIndividualExpenseSliderContext>(
      MultiStepFlowContext
    );

  const total = multiStepContext
    .getReminderList()
    .reduce((a, b: GetUserGroupExpenseSharesListItem) => {
      a += b.shareAmount;
      return a;
    }, 0);
  return (
    <View {...getTestId('View.170a939c-628f-47a4-9c55-8f7cb1781419')}>
      <View
        {...getTestId('View.71e0ffdb-4ae6-44bc-b99a-e78c7d20a60c')}
        style={{paddingTop: 100}}>
        <SuccessNewContainer
          {...getTestId(
            'SuccessNewContainer.9b9673a6-bbee-49b6-ab1c-2dc2f3119dbe'
          )}
          style={{paddingTop: 0, marginTop: 0}}
          message={returnedMessage()}
          title={`${total.toFixed(2)} ${t(
            `general.currencies.${multiStepContext.expense.expenseCurrency.toLocaleLowerCase()}`
          )}`}
        />
        <PageSpace
          {...getTestId('PageSpace.c58d7402-2ad6-436f-9fd2-6b7932f69063')}
        />
      </View>
    </View>
  );
});

type FooterProps = {
  action: () => void,
  step: number,
  closeSlider: () => boolean,
};
const Footer = React.forwardRef((props: FooterProps, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [isDisabled, setIsDisabled] = React.useState({
    loading: false,
    disabled: true,
  });
  React.useImperativeHandle(ref, () => ({
    disableSetter,
    returnIsDisabled,
    setLoading,
  }));

  const disableSetter = (condition: boolean) => {
    setIsDisabled((pre) => ({...pre, disabled: condition}));
  };

  const returnIsDisabled = () => {
    return isDisabled;
  };
  const setLoading = (loadingStatus: boolean = true) => {
    return setIsDisabled((pre) => ({
      disabled: loadingStatus,
      loading: loadingStatus,
    }));
  };
  const action = async () => {
    setLoading(true);
    await props.action();
    setLoading(false);
  };
  if (props.step === 0) {
    return (
      <View
        {...getTestId('View.bdba3c5a-5168-4529-8287-3e1e3aacaa17')}
        style={{padding: AppStylesV2.page_padding}}>
        <Button
          label={t('expenses.send')}
          disabled={isDisabled.disabled}
          loading={isDisabled.loading}
          action={action}
        />
      </View>
    );
  }
  return (
    <View
      {...getTestId('View.c9b60854-2e1e-4d19-b328-7972660a2fe2')}
      style={{padding: AppStylesV2.page_padding}}>
      <Button label={t('expenses.done')} action={props.closeSlider} />
    </View>
  );
});

const SendReminderExpenseSelector = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const consumerId = useSelector(getUserConsumerId);
  const {t} = useTranslation();
  const dispatch = useDispatch;
  const MultiStepContext: SendReminderIndividualExpenseSliderContext =
    React.useContext(MultiStepFlowContext);

  const updateExpense = (item: ExpenseType, isSelected: boolean = true) => {
    MultiStepContext.handleElement(item);
  };
  /* Data Rendering*/
  const dataRender = () => {
    const {wallet, nonWallet} = dataSplitter();
    let arr = [];
    if (wallet.length > 0) {
      arr.push({
        data: wallet,
        title: '', // t('expenses.urpayContacts').toLocaleUpperCase(),
      });
    }

    if (nonWallet.length > 0) {
      arr.push({data: nonWallet, title: t('expenses.otherContacts')});
    }
    return arr;
  };

  /* Forming Two Sets Wallet ,NonWallet Users  */
  const dataSplitter = () => {
    const filteredList = MultiStepContext.expense.shares.filter(
      (element: GetUserGroupExpenseSharesListItem) => {
        return (
          element.sharePartyId !== consumerId && element.shareSettled === false
        );
      }
    );
    const reduced = filteredList.reduce(
      (a, b: GetUserGroupExpenseSharesListItem) => {
        if (b.sharePartyId === undefined) {
          a.nonWallet.push(b);
        } else {
          a.wallet.push(b);
        }
        return a;
      },
      {wallet: [], nonWallet: []}
    );
    return reduced;
  };

  /* If List of netSettlement empty  return empty screen */

  return (
    <View
      {...getTestId('View.7a2e7e35-c44d-4180-baae-8943149be403')}
      style={{flex: 1}}>
      <Text
        {...getTestId('Text.6db8f3e8-88b5-4769-ba09-64fb7fb0876a')}
        size={7}
        weight={'regular'}
        align={'center'}
        numberOfLines={2}
        color={AppStylesV2.content_paragraph}
        style={{margin: 20}}>
        {t('expenses.messages.selectMemberForReminder')}
      </Text>
      <ListView
        {...getTestId('ListView.775bb486-27b8-4f00-b746-951b400cee8a')}
        renderHeader={() => (
          <Dashboard_HeaderText
            {...getTestId(
              'Dashboard_HeaderText.27303009-412b-4555-a173-48fe3d5cb059'
            )}
            title={MultiStepContext?.expense?.expenseName}
          />
        )}
        isScrollEnabled={false}
        onRefresh={() => {
          Promise.resolve();
        }}
        onLoadMore={() => Promise.resolve()}
        ListEmptyComponent={() => (
          <ExpenseListEmptyListView
            {...getTestId(
              'ExpenseListEmptyListView.c46459f8-5644-4c33-8c74-1451f7a3e2a9'
            )}
            type={'expense'}
          />
        )}
        data={MultiStepContext.expense.shares.filter(
          (element) =>
            element.sharePartyId !== consumerId &&
            element.shareSettled === false
        )}
        sectionHeaderTextSize={7}
        sectionHeaderTextStyle={{color: AppStylesV2.content_paragraph}}
        renderComponent={({item, index}) => (
          <SendReminderExpenseItem
            index={index}
            {...getTestId(
              'SendReminderExpenseItem.37c1cac9-5719-441c-9d43-ce40e2be03a4' +
                index
            )}
            item={item}
            updateExpense={updateExpense}
            isActivate={MultiStepContext.isElementInList(item)}
          />
        )}
      />
    </View>
  );
};

type SendReminderExpenseItemProps = {
  item: GetUserGroupExpenseSharesListItem,
  updateExpense: (item: ExpenseType, selected: boolean) => void,
  isActivate: boolean,
  index: number,
};

const SendReminderExpenseItem = React.memo(
  (props: SendReminderExpenseItemProps) => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const [isActive, setIsActive] = React.useState(props.isActivate);
    const onUserSelect = () => {
      setIsActive((pre) => !pre);

      props.updateExpense(props.item);
    };
    const returnedNikeName =
      Util.Functions.returnSplitExpenseDisplayedContactNumber(
        props.item.sharePartyMobile,
        props.item.sharePartyNickname
      );

    const renderSelectionButton = React.useCallback(() => {
      // if (props?.item.sharePartyId === undefined) {
      //   return (
      //     <Text

      // {...getTestId('Text.c7d557c5-3314-432d-b326-f35621638489')}
      //       color={AppStylesV2.content_paragraph}
      //       size={4}
      //       numberOfLines={1}
      //       weight={'regular'}>
      //       Non Wallet Consumer
      //     </Text>
      //   );
      // }

      return (
        <CheckBox
          isActive={isActive}
          color={AppStylesV2.secondary_yellow}
          size={25}
          id={props.item.sharePartyId}
          onClick={onUserSelect}
        />
      );
    }, [isActive]);
    return (
      <Card
        onPress={onUserSelect}
        style={{
          alignItems: 'center',
          marginBottom: 5,
          borderColor: AppStylesV2.secondary_yellow,
          width: '100%',
        }}>
        <View
          {...getTestId('View.0dd9359a-f1e6-4aa3-bac2-d1698ee35c8d')}
          style={{alignItems: 'center', flexDirection: 'row'}}>
          <CircleIconView
            {...getTestId(
              'CircleIconView.a9d629da-9716-48b5-9b9c-70417cdfab67'
            )}
            type={'text'}
            icon={{color: AppStylesV2.content_inverted}}
            size={50}
            ratio={0.5}
            bg={Util.Functions.GetNameBgColor(returnedNikeName)}
            label={returnedNikeName}
            withUrPayLogo={props?.item?.sharePartyId !== undefined}
          />
          <View
            {...getTestId('View.59a49335-5e3a-42d9-b55b-04be349a8f60')}
            style={{
              flex: 1,
              flexDirection: 'column',
              marginStart: 10,
              paddingEnd: 20,
            }}>
            <Text
              {...getTestId('Text.258bd1c7-2b3b-4043-9f79-bb2968a1599a')}
              size={5}
              numberOfLines={1}
              weight={'regular'}
              style={{color: AppStylesV2.primary_600}}>
              {Util.Functions.returnSplitExpenseDisplayedContactNumber(
                props.item.sharePartyMobile,
                props.item.sharePartyNickname
              )}
            </Text>
            <Text
              {...getTestId('Text.b9089814-cd5d-4790-a796-4553e6fc5ea7')}
              color={AppStylesV2.content_paragraph}
              size={4}
              numberOfLines={1}
              weight={'regular'}>
              {Util.Functions.MoneyFormat(Math.abs(props.item.shareAmount)) +
                ' ' +
                'SAR'}
            </Text>
          </View>
          <View
            {...getTestId('View.d36c2621-ed5d-427f-8060-976688ef0d7b')}
            style={{
              marginStart: 'auto',
              alignItems: 'flex-end',
            }}>
            {renderSelectionButton()}
          </View>
        </View>
        {/*{isActive && (*/}
        {/*  <View>*/}
        {/*    <LabelValue*/}
        {/*      data={[*/}
        {/*        {*/}
        {/*          label: t("expenses.youOwe"),*/}
        {/*          value: Util.Functions.MoneyFormat(props.item.owesAmount),*/}
        {/*        },*/}
        {/*        {*/}
        {/*          label: t("expenses.youOwed"),*/}
        {/*          value: Util.Functions.MoneyFormat(props.item.owedAmount),*/}
        {/*        },*/}
        {/*        {*/}
        {/*          label: "line",*/}
        {/*        },*/}
        {/*        {*/}
        {/*          label: t("expenses.total"),*/}
        {/*          value: Util.Functions.MoneyFormat(props.item.netResultAmount),*/}
        {/*        },*/}
        {/*      ]}*/}
        {/*    />*/}
        {/*  </View>*/}
        {/*)}*/}
      </Card>
    );
  },
  () => true
);
