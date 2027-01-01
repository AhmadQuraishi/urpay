// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';

import {useDispatch, useSelector} from 'react-redux';
import {ExpandGroupSlider} from './expandGroupSlider.type';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../components/PageContainer';
import {ListView} from '../../components/ListView';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {Util} from 'urpay/utils';
import {View, TouchableOpacity} from 'react-native';
import {Amount} from '../../components/Amount';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Text from '../../components/Text';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Member, ExpenseType} from './expandGroupSlider.type';
import {CircleIconView} from '../../components/CircleIconView';
import {useTranslation} from 'react-i18next';
import {Dashboard_HeaderText} from '../dashboard/headerText';

import {AddExpense} from '../expensesAddExpense/newAddExpense';

import {ManageExpenseActions} from '../expensesManageExpense/manageExpenseActions';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ExpenseListEmptyListView} from '../expenseAddGroupExpense/expenssEptyView';
import {style} from './groupDetailes.style';
import {GetUserGroupExpenseSharesListExpenseItem} from '../../features/Qatta/api/splitwise.types';
import type {GetUserGroupExpenseSharesListItem} from '../../features/Qatta/api/splitwise.types';
import {SendReminderIndividualExpense} from '../expensesManageExpense/sendReminderIndividualExpense';
import {getUserConsumerId, getUserMobile} from 'urpay/redux/redux.selectors';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  members: Member,
};
type ExpenseArrayType = ExpenseType[];

export const GroupDetails = React.forwardRef((props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const addExpenseRef = React.useRef();
  const [expensesList, setExpensesList] =
    React.useState<GetUserGroupExpenseSharesListExpenseItem[]>(null);
  const userConsumerId = useSelector(getUserConsumerId);
  const userMobile = useSelector(getUserMobile);
  const [loading, setLoading] = React.useState(true);
  const sendReminder = React.useRef();
  const MultiStepContext =
    React.useContext<ExpandGroupSlider>(MultiStepFlowContext);
  const dispatch = useDispatch();
  const balanceDetails = React.useRef(
    MultiStepContext.getCurrentDetails().groupBalanceDetails
  );
  React.useEffect(() => {
    getExpensesList().then();
  }, []); // to check groupId after merge

  React.useImperativeHandle(ref, () => ({
    updateDetailsPage: groupStatusUpdater,
  }));
  const openSendReminder = () => {
    sendReminder.current.open('top');
  };

  // unused
  // const expenseDetailsSetter = (item) => {
  //   setExpenseDetails(item);
  // };

  const closeSendReminder = () => {
    sendReminder.current.close();
  };
  const getExpensesList = async () => {
    if (!loading) {
      setLoading(true);
    }

    try {
      const response =
        await API.API_Calls.Splitwise.getUserGroupExpenseSharesList({
          groupId:
            MultiStepContext.getCurrentDetails().groupBalanceDetails.groupId,
          expenseSharesStatus: 'ALL',
          outputType: 'WITH_SHARES',
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        setExpensesList([]);
      }

      setExpensesList(response.expenses);
    } catch (e) {
      console.error('getExpensesList', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };
  const groupStatusUpdater = async (withListUPdate: boolean = true) => {
    groupAmountUpdater();

    await getExpensesList();
  };
  const groupAmountUpdater = () => {
    balanceDetails.current = {
      groupBalanceAmount:
        MultiStepContext.getCurrentDetails().groupBalanceDetails
          .groupBalanceAmount,
      groupBalanceAmountOwe:
        MultiStepContext.getCurrentDetails().groupBalanceDetails
          .groupBalanceAmountOwe,
      groupBalanceAmountOwed:
        MultiStepContext.getCurrentDetails().groupBalanceDetails
          .groupBalanceAmountOwed,
      groupBalanceStatus:
        MultiStepContext.getCurrentDetails().groupBalanceDetails
          .groupBalanceStatus,
    };
  };

  const RenderExpense = React.useCallback(
    ({
      item,
      index,
    }: {
      item: GetUserGroupExpenseSharesListExpenseItem,
      index: number,
    }) => {
      const user: GetUserGroupExpenseSharesListItem = item?.shares?.find(
        (element: GetUserGroupExpenseSharesListItem) =>
          element?.sharePartyId === userConsumerId
      );
      const isPaidByMe = user?.payToPartyId === user?.sharePartyId;
      return (
        <ListView_FlatListItemTransactional
          index={index}
          {...getTestId(
            'ListView_FlatListItemTransactional.47714e76-a277-4475-8baf-7a2f31d7c53b' +
              index
          )}
          id={item.expenseId}
          iconType={'text'}
          leftIcon={''}
          iconSettings={{
            bg: Util.Functions.GetNameBgColor(item.expenseName),
            iconColor: AppStylesV2.content_inverted,
          }}
          firstRow={{
            leftValueWithLineThrough:
              (isPaidByMe && item?.isSettled) ||
              (user?.shareSettled && !isPaidByMe),
            leftValue: item.expenseName,
            rightValue: {
              withLineThrough:
                (isPaidByMe && item?.isSettled) ||
                (user?.shareSettled && !isPaidByMe),
              val: Util.Functions.MoneyFormat(item.expenseAmount),
              currency: t('general.sar'),
            },
          }}
          secRow={{
            leftValue:
              t('expenses.paidBy') +
              ' ' +
              (item?.expensePaidByPartyMobile == userMobile
                ? t('expenses.me')
                : Util.Functions.returnSplitExpenseDisplayedContactNumber(
                    item.expensePaidByPartyMobile,
                    item.expensePaidByNickname
                  )),
            rightValue: Util.Functions.FormatDateRelativeToToday(
              item.expenseDateTime
            ), // moment(item.expenseDateTime).format('LL'),
          }}
          transactionType={'DEFAULT'}>
          <ManageExpenseActions
            {...getTestId(
              'ManageExpenseActions.579eb5cd-e020-4efa-ade7-f05fcfb8b629' +
                index
            )}
            expenseDetails={{
              expenseId: item.expenseId,
              isEditable: item.isEditable,
              groupId: item.groupId,
              expenseName: item.expenseName,
              expenseAmount: item.expenseAmount,
              expenseCategory: item.expense,
              expenseCreatedByNickname: item.expenseCreatedByNickname,
              expenseCreatedByPartyId: item.expenseCreatedByPartyId,
              expenseCurrency: item.expenseCurrency,
              expenseDateTime: item.expenseDateTime,
              expenseDescription: item.expenseDescription,
              expensePaidByNickname: item.expensePaidByNickname,
              expensePaidByPartyId: item.expensePaidByPartyId,
              expenseSplitMethod: item.expenseSplitMethod,
              expensePaidByPartyMobile: item.expensePaidByPartyMobile,
              shares: item.shares,
            }}
            onRateClose={() => {
              props.sliderRef?.current?.close();
            }}
            onRefresh={MultiStepContext.groupStatusUpdater}
          />
        </ListView_FlatListItemTransactional>
      );
    },
    []
  );
  const getAmountStyle = (owed: boolean = false) => {
    if (owed === true) {
      return {color: AppStylesV2.content_positive, textAlign: 'center'};
    } else {
      return {color: AppStylesV2.content_negative, textAlign: 'center'};
    }
  };
  const totalAmountCondition = () => {
    return (
      MultiStepContext.getCurrentDetails().groupBalanceDetails
        .groupBalanceStatus !== 'OWE'
    );
  };
  const totalAmountStyle = () => {
    return getAmountStyle(totalAmountCondition());
  };

  const valueFormatter = (value: number): string => {
    if (value === undefined) {
      return Util.Functions.MoneyFormat(0);
    }
    return Util.Functions.MoneyFormat(Math.abs(value));
  };
  const RenderHeader = () => {
    return (
      <Dashboard_HeaderText
        {...getTestId(
          'Dashboard_HeaderText.37230cb7-181f-4fce-9ae7-c1bac06d7406'
        )}
        disabled={
          MultiStepContext.getCurrentDetails().groupBalanceDetails
            .groupStatus !== 'ACTIVE'
        }
        title={t('expenses.expenses')}
        seeAllAction={addExpense}
        iconName={'AddCircle'}
        iconText={t('expenses.addNewExpense')}
        style={{width: '100%', paddingHorizontal: AppStylesV2.page_padding}}
      />
    );
  };
  const addExpense = () => {
    addExpenseRef.current.open();
  };

  const refresh = async () => {
    await MultiStepContext.groupStatusUpdater();
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.165dd8f8-c169-4523-b5be-888e0037a714')}
      style={styles.mainContainer}>
      <CircleIconView
        {...getTestId('CircleIconView.c51a2efa-9273-42bc-abc5-d4dd88867fd6')}
        style={styles.circleIconViewStyle}
        size={120}
        withSecure={true}
        label={
          MultiStepContext.getCurrentDetails().groupBalanceDetails.groupName
        }
        type={
          MultiStepContext.getCurrentDetails().groupBalanceDetails
            .groupAvatar === undefined
            ? 'text'
            : 'img'
        }
        bg={Util.Functions.GetNameBgColor(
          MultiStepContext.getCurrentDetails().groupBalanceDetails.groupName
        )}
        icon={{
          name:
            MultiStepContext.getCurrentDetails().groupBalanceDetails
              .groupAvatar === undefined
              ? MultiStepContext.getCurrentDetails().groupBalanceDetails
                  .groupName
              : Util.Functions.GetProfileImageURI(
                  MultiStepContext.getCurrentDetails().groupBalanceDetails
                    .groupAvatar
                ),
          color: AppStylesV2.content_inverted,
        }}
      />
      <PageSpace
        {...getTestId('PageSpace.829034ce-26e1-4104-aad4-e68a48a5c855')}
      />
      <Text
        {...getTestId('Text.7e005084-b0a3-41ad-8d3c-686cbdfa489b')}
        size={17}
        weight={'bold'}
        style={{marginBottom: 3}}>
        {MultiStepContext.getCurrentDetails().groupBalanceDetails.groupName}
      </Text>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.c1bb2eeb-99c6-4823-998d-4018371d405d')}
        onPress={() => {
          MultiStepContext.activeStepSetter(1);
        }}>
        <Text
          {...getTestId('Text.0ed87e47-eac9-4198-abd1-93dc93bde47b')}
          size={6}
          color={AppStylesV2.secondary_yellow}
          style={{textAlign: 'center'}}>
          {t('expenses.ViewMembers')}
        </Text>
      </TouchableOpacity>
      <PageSpace
        {...getTestId('PageSpace.687ca90d-50e6-456a-8ece-47fe1a628d10')}
      />
      <View
        {...getTestId('View.19de2fe8-79ef-4e72-bef2-f33daf2cf395')}
        style={styles.totalAmountStyle}>
        <Amount
          {...getTestId('Amount.ae23d428-1eac-4054-80a4-4c5e142c161f')}
          isNumberBold={false}
          currencyStyle={totalAmountStyle()}
          amountStyle={totalAmountStyle()}
          currency={totalAmountCondition() ? '+' : '-'}
          amount={valueFormatter(balanceDetails.current.groupBalanceAmount)}
          amountSize={30}
          currencySize={0}
        />
        <Text
          {...getTestId('Text.49ac2aaa-0f6e-413a-8077-f80c5996e062')}
          size={6}
          style={totalAmountStyle()}>
          {t('general.sar')}
        </Text>
      </View>
      <Text
        {...getTestId('Text.45a1e846-bbbe-403a-9368-fce1482f0c08')}
        size={3}
        color={AppStylesV2.content_paragraph}
        style={{textAlign: 'center'}}>
        {t('expenses.netAmount')}
      </Text>
      <PageSpace
        {...getTestId('PageSpace.a034f094-406c-4ca4-8a02-5032e3c4b940')}
      />
      <View
        {...getTestId('View.1fa3f87b-4ebb-42f1-87e8-81392e09f89f')}
        style={styles.horizontalSeparator}
      />
      <View
        {...getTestId('View.f2f36010-bf33-41f7-91ed-8905cda373f5')}
        style={styles.detailedAmountContainer}>
        <View {...getTestId('View.955710d6-2640-48a6-ae58-66c2d51c5a20')}>
          <View
            {...getTestId('View.256fa179-2f09-4461-bbd3-0a2b9b53f40c')}
            style={{flexDirection: 'row', alignItems: 'center'}}>
            <Amount
              {...getTestId('Amount.9cc3e61c-8dcd-40dc-a3fc-528c74808bd9')}
              isNumberBold={false}
              currencyStyle={getAmountStyle(false)}
              amountStyle={getAmountStyle(false)}
              currency={'-'}
              amount={valueFormatter(
                balanceDetails.current.groupBalanceAmountOwe
              )}
              amountSize={10}
              currencySize={3}
            />
            <Text
              {...getTestId('Text.cdeccec2-515b-4f14-81a2-9f4ebff2cc22')}
              size={6}
              style={getAmountStyle()}>
              {t('general.sar')}
            </Text>
          </View>
          <PageSpace
            {...getTestId('PageSpace.0d636948-a0bf-4f33-abfe-70d26d482ac0')}
          />
          <Text
            {...getTestId('Text.fe55ca39-bf77-4b37-b2ae-58d965ed16f5')}
            size={3}
            color={AppStylesV2.content_paragraph}
            style={{textAlign: 'center'}}>
            {t('expenses.youOwe')}
          </Text>
        </View>
        <View
          {...getTestId('View.cca81bee-242b-4753-a775-b5616095288c')}
          style={styles.verticalSeparator}
        />
        <View
          {...getTestId('View.95f7d347-cb79-43cf-82fd-f9a888623c41')}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            {...getTestId('View.241f66f9-7659-479c-9839-61941e8486f5')}
            style={styles.totalAmountStyle}>
            <Amount
              {...getTestId('Amount.2b9db7a6-814f-4592-8576-1212dbee9007')}
              isNumberBold={false}
              currencyStyle={getAmountStyle(true)}
              amountStyle={getAmountStyle(true)}
              currency={'+'}
              amount={valueFormatter(
                balanceDetails.current.groupBalanceAmountOwed
              )}
              amountSize={10}
              currencySize={4}
            />
            <Text
              {...getTestId('Text.bce1e39b-2ab3-4d60-997d-06d6cd1d8179')}
              size={6}
              style={getAmountStyle(true)}>
              {t('general.sar')}
            </Text>
          </View>
          <PageSpace
            {...getTestId('PageSpace.aff4ff85-e35a-49cd-afc4-4223c986033c')}
          />
          <Text
            {...getTestId('Text.0bd58ded-a0af-49ba-9a48-e642450feb9c')}
            size={3}
            color={AppStylesV2.content_paragraph}
            style={{textAlign: 'center'}}>
            {t('expenses.youOwed')}
          </Text>
        </View>
      </View>
      <View
        {...getTestId('View.000041c1-0367-4f05-8eb2-199cb5f0aa2c')}
        style={styles.horizontalListSeparator}
      />
      <PageSpace
        {...getTestId('PageSpace.77351bff-4d79-42ed-bd7a-5d69cc4eed92')}
      />
      <RenderHeader
        {...getTestId('RenderHeader.a961fabc-c376-4da3-8e32-04db5853181a')}
      />
      {loading ? (
        <View
          {...getTestId('View.484a92b6-1fca-4d42-983a-b54a2b1e9c8a')}
          style={{marginVertical: AppStylesV2.page_padding}}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.f9b837b2-4abd-4d99-8e56-e9f74f8b708a'
            )}
          />
        </View>
      ) : (
        <ListView
          {...getTestId('ListView.a16e08f8-c61e-4583-87d1-d2fda795b7c4')}
          isScrollEnabled={false}
          ListEmptyComponent={ExpenseListEmptyListView}
          listStyle={{width: '100%'}}
          data={expensesList}
          onRefresh={() => Promise.resolve()}
          renderComponent={RenderExpense}
          onLoadMore={() => Promise.resolve()}
        />
      )}
      {MultiStepContext.getCurrentDetails().groupBalanceDetails.groupId !==
        undefined && (
        <AddExpense
          {...getTestId('AddExpense.0950454c-ab78-448e-a54f-570d3de3d13b')}
          ref={addExpenseRef}
          selectedGroupId={
            MultiStepContext.getCurrentDetails().groupBalanceDetails.groupId
          }
          initialStep={1}
          refresh={refresh}
        />
      )}
    </PageContainer>
  );
});
