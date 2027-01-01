// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {ListView} from '../../components/ListView';
import {useDispatch} from 'react-redux';
import {ExpenseListEmptyListView} from '../expenseAddGroupExpense/expenssEptyView';
import Text from '../../components/Text';
import Card from '../../components/Card';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from 'urpay/utils';
import {CheckBox} from '../../components/Checkbox';
import type {SattleGroupExpenssSliderType} from './sattleGroupExpenssSlider';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {GetUserExpenseGroupBalanceDetailsItem} from '../../features/Qatta/api/splitwise.types';
import LabelValue from '../../components/LabelValue/labelValue';
import {SliderModalTitle} from '../../components/SliderModalV2/sliderModalV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  titleSetter: (title: string) => void,
  getSelectedExpense: (expense: GetUserExpenseGroupBalanceDetailsItem) => void,
  unsatledExpenses: GetUserExpenseGroupBalanceDetailsItem[],
};

export const SattleGroupExpenseSelector = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch;
  const MultiStepContext: SattleGroupExpenssSliderType =
    React.useContext(MultiStepFlowContext);

  const updateExpense = (
    item: GetUserExpenseGroupBalanceDetailsItem,
    isSelected: boolean
  ) => {
    if (!isSelected) {
      MultiStepContext.removeSelectedExpense(item);
      return;
    }

    MultiStepContext.addSelectedExpense(item);
    MultiStepContext.updateButtons();
  };

  /* Data Rendering*/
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
    const reduced = MultiStepContext.getCurrentDetails().settleList.reduce(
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

  return (
    <View
      {...getTestId('View.da4282d5-7d94-4fca-921e-d223781cf025')}
      style={{flex: 1}}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.203316c8-2838-4120-b186-a1f5885c75b5')}
        subTitle={t('expenses.selectQttaMsg')}
      />
      <ListView
        {...getTestId('ListView.082e14f6-2c2f-4a66-a75b-c50c73b84eee')}
        EmptyComponent={<ExpenseListEmptyListView type={'settleExpense'} />}
        onRefresh={() => Promise.resolve()}
        onLoadMore={() => Promise.resolve()}
        onReisScrollEnabled={false}
        data={MultiStepContext.getCurrentDetails().settleList}
        sectionHeaderTextSize={7}
        sectionHeaderTextStyle={{color: AppStylesV2.content_paragraph}}
        renderComponent={(componentParams: {
          item: GetUserExpenseGroupBalanceDetailsItem,
          index: number,
        }) => (
          <ExpenseItem
            index={componentParams.index}
            {...getTestId(
              'ExpenseItem.8b567285-8d42-499f-8000-6d599dc7a902' +
                componentParams.index
            )}
            item={componentParams.item}
            updateExpense={updateExpense}
            isActive={MultiStepContext.isItemSelected(
              componentParams.item.secondPartyId
            )}
          />
        )}
      />
    </View>
  );
};

type ExpenseItemProps = {
  item: GetUserExpenseGroupBalanceDetailsItem,
  updateExpense: (
    item: GetUserExpenseGroupBalanceDetailsItem,
    selected: boolean
  ) => void,
  isActive: boolean,
};

const ExpenseItem = (props: ExpenseItemProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [selected, setSelected] = React.useState(false);
  const onUserSelect = () => {
    if (props?.item.secondPartyId !== undefined) {
      props.updateExpense(props.item, !selected);
    }
    setSelected(!selected);
  };
  const returnedNikeName =
    Util.Functions.returnSplitExpenseDisplayedContactNumber(
      props.item.secondMobile,
      props.item.secondNickName
    );

  /* If  UrPay contact it willRender Selection Box otherwise Nothing  */
  const renderSelectionButton = React.useCallback(() => {
    if (props?.item.secondPartyId === undefined) {
      return (
        <Text
          {...getTestId('Text.460bbcd1-1408-40cb-82d7-2f0dc9924d23')}
          color={AppStylesV2.content_paragraph}
          size={4}
          numberOfLines={1}
          weight={'regular'}>
          {t('expenses.nonWallet.Consumer')}
        </Text>
      );
    }

    return (
      <CheckBox
        isActive={selected}
        color={AppStylesV2.secondary_yellow}
        size={25}
        id={props.item.secondPartyId}
        onClick={onUserSelect}
      />
    );
  }, [selected]);

  return (
    <Card
      onPress={onUserSelect}
      style={{
        marginBottom: 5,
        borderColor: AppStylesV2.secondary_yellow,
        width: '100%',
      }}>
      <View
        {...getTestId('View.1c868c51-86cd-4773-90ee-47ddee7d36f5')}
        style={{alignItems: 'center', flexDirection: 'row'}}>
        <CircleIconView
          {...getTestId('CircleIconView.0ea98dbe-935c-40d3-b080-bd9f0e94ef8f')}
          type={'text'}
          icon={{color: AppStylesV2.content_inverted}}
          size={50}
          ratio={0.5}
          withUrPayLogo={props.item.secondPartyId !== undefined}
          bg={Util.Functions.GetNameBgColor(returnedNikeName)}
          label={returnedNikeName}
        />
        <View
          {...getTestId('View.5db625b3-1d35-4b22-8129-4e0a4d238ab7')}
          style={{
            flex: 1,
            flexDirection: 'column',
            marginStart: 10,
            paddingEnd: 20,
          }}>
          <Text
            {...getTestId('Text.4996e2cf-1015-43cb-86f6-aced08fe0887')}
            size={5}
            numberOfLines={1}
            weight={'regular'}
            style={{color: AppStylesV2.primary_600}}>
            {returnedNikeName}
          </Text>
          <Text
            {...getTestId('Text.e319141e-9872-4e24-9384-4c5e41012eb7')}
            color={AppStylesV2.content_paragraph}
            size={4}
            numberOfLines={1}
            weight={'regular'}>
            {Util.Functions.MoneyFormat(props.item.netResultAmount) +
              ' ' +
              'SAR'}
          </Text>
        </View>
        <View
          {...getTestId('View.752401cb-f9b2-437b-829a-5ee167813753')}
          style={{
            marginStart: 'auto',
            alignItems: 'flex-end',
          }}>
          {renderSelectionButton()}
        </View>
      </View>
      {selected && (
        <View {...getTestId('View.96557825-d2d7-4b94-aea2-a806d95f4134')}>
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
                label: t('expenses.netTotal'),
                value: Util.Functions.MoneyFormat(props.item.netResultAmount),
              },
            ]}
          />
        </View>
      )}
    </Card>
  );
};
