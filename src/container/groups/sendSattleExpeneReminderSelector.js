// @flow

// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {ListView} from '../../components/ListView';
import type {GroupMemberType} from './index.type';
import {useDispatch} from 'react-redux';
import {ExpenseListEmptyListView} from '../expenseAddGroupExpense/expenssEptyView';
import {ExpenseType, ShareType} from './sattleGroupExpenssSlider';

import Text from '../../components/Text';
import type {SendSattleGroupExpenseSliderContext} from './sendSattelExpensReminderSlider';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Card from '../../components/Card';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from 'urpay/utils';
import {CheckBox} from '../../components/Checkbox';
import {BalanceDetails} from './sattleGroupExpenssSlider';
import type {GetUserExpenseGroupBalanceDetailsItem} from '../../features/Qatta/api/splitwise.types';
import LabelValue from '../../components/LabelValue/labelValue';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  titleSetter: (title: string) => void,
  getExpenssInFormation: (groupMembers: GroupMemberType) => void,
  unsatledExpenses: ExpenseType[],
};

export const SendReminderExpenseSelector = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch;
  const MultiStepContext: SendSattleGroupExpenseSliderContext =
    React.useContext(MultiStepFlowContext);

  const updateExpense = (item: ExpenseType, isSelected: boolean = true) => {
    MultiStepContext.updateSelectedShare(item);
  };

  const dataRender = () => {
    const {wallet, nonWallet} = dataSplitter();
    let arr = [];
    if (wallet.length > 0) {
      arr.push({
        data: wallet,
        title: t('general.urpayContacts').toLocaleUpperCase(),
      });
    }

    if (nonWallet.length > 0) {
      arr.push({data: nonWallet, title: t('expenses.otherContacts')});
    }
    return arr;
  };

  /* Forming Two Sets Wallet ,NonWallet Users  */
  const dataSplitter = () => {
    const reduced =
      MultiStepContext.getCurrentDetails().sendReminderList.reduce(
        (a, b: GetUserExpenseGroupBalanceDetailsItem) => {
          if (b.secondPartyId === undefined) {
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
      {...getTestId('View.5e2eb11f-d98b-4063-92ce-f878389d0aed')}
      style={{flex: 1}}>
      <ListView
        {...getTestId('ListView.3f4f10db-b6c9-423a-85bd-7bf459e36ee9')}
        onRefresh={() => {
          return Promise.resolve();
        }}
        onLoadMore={() => Promise.resolve()}
        ListEmptyComponent={() => (
          <ExpenseListEmptyListView
            {...getTestId(
              'ExpenseListEmptyListView.7cb9e1d0-757e-4ab6-b173-4860f1d614ec'
            )}
            type={'expense'}
          />
        )}
        data={MultiStepContext.getCurrentDetails().sendReminderList}
        sectionHeaderTextSize={7}
        sectionHeaderTextStyle={{color: AppStylesV2.content_paragraph}}
        renderComponent={({item, index}) => (
          <SendReminderExpenseItem
            index={index}
            {...getTestId(
              'SendReminderExpenseItem.33846c12-d76c-4c46-8aae-79ee09fcc98a' +
                index
            )}
            item={item}
            updateExpense={updateExpense}
            isActivate={MultiStepContext.isElementSelected(item)}
          />
        )}
      />
    </View>
  );
};

type SendReminderExpenseItemProps = {
  item: GetUserExpenseGroupBalanceDetailsItem,
  updateExpense: (item: ExpenseType, selected: boolean) => void,
  isActivate: boolean,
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
        props.item.secondMobile,
        props.item.secondNickName
      );

    const renderSelectionButton = React.useCallback(() => {
      return (
        <CheckBox
          isActive={isActive}
          color={AppStylesV2.secondary_yellow}
          size={25}
          id={props.item.secondPartyId}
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
          {...getTestId('View.162c0fbf-b6f8-4cc6-b316-cd55bfe0606d')}
          style={{alignItems: 'center', flexDirection: 'row'}}>
          <CircleIconView
            {...getTestId(
              'CircleIconView.89be12bd-e590-4103-ac63-39fd5768d1d4'
            )}
            type={'text'}
            icon={{color: AppStylesV2.content_inverted}}
            size={50}
            ratio={0.5}
            withUrPayLogo={props.item.secondPartyId !== undefined}
            bg={Util.Functions.GetNameBgColor(returnedNikeName)}
            label={returnedNikeName}
          />
          <View
            {...getTestId('View.8e25657c-54da-4b2b-ba5f-5a0dc54fdbe6')}
            style={{
              flex: 1,
              flexDirection: 'column',
              marginStart: 10,
              paddingEnd: 20,
            }}>
            <Text
              {...getTestId('Text.4266bfc6-65d3-4777-a7eb-d625c5f88ada')}
              size={5}
              numberOfLines={1}
              weight={'regular'}
              style={{color: AppStylesV2.primary_600}}>
              {Util.Functions.returnSplitExpenseDisplayedContactNumber(
                props.item.secondMobile,
                props.item.secondNickName
              )}
            </Text>
            <Text
              {...getTestId('Text.cc2025bf-4615-4c8a-8d16-27eb3cb527c2')}
              color={AppStylesV2.content_paragraph}
              size={4}
              numberOfLines={1}
              weight={'regular'}>
              {Util.Functions.MoneyFormat(
                Math.abs(props.item.netResultAmount)
              ) +
                ' ' +
                'SAR'}
            </Text>
          </View>
          <View
            {...getTestId('View.ee3393ac-9a4e-4dbc-9906-e22b17e74f0d')}
            style={{
              marginStart: 'auto',
              alignItems: 'flex-end',
            }}>
            {renderSelectionButton()}
          </View>
        </View>
        {isActive && (
          <View {...getTestId('View.ceaa4734-f41d-4dd2-8649-688d9657d65c')}>
            <LabelValue
              data={[
                {
                  label: t('expenses.youOwe'),
                  value: Util.Functions.MoneyFormat(props.item.owesAmount),
                },
                {
                  label: t('expenses.youOwed'),
                  value: Util.Functions.MoneyFormat(props.item.owedAmount),
                },
                {
                  label: 'line',
                },
                {
                  label: t('expenses.total'),
                  value: Util.Functions.MoneyFormat(props.item.netResultAmount),
                },
              ]}
            />
          </View>
        )}
      </Card>
    );
  },
  () => true
);
