import React, {useCallback, useMemo} from 'react';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import ScreenListView from 'src/v2/components/organisms/screenListView';
import CellView from 'src/v2/components/molecules/cellView';
import EmptyView from 'src/v2/components/molecules/emptyView';
import ErrorView from 'src/v2/components/molecules/errorView';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import {AppStylesV2} from 'src/AppV2.style';
import useController from './useController';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';
import SegmentControl from 'src/v2/components/molecules/segmentControl';
import {useStyle} from 'src/Theme/useStyle';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import styles from './styles';
import {formatDate} from '../../utils/utils';
import {Util} from 'urpay/utils/index';
import {MUSANED_PAYMENT_STATUS, SalaryHistoryType} from '../../constants';
import ScheduledStatusFilterSheet from '../../components/scheduledStatusFilterSheet';
import Button from 'src/v2/components/atoms/button';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import ScheduledPaymentCard from './components/ScheduledPaymentCard';

export type SalaryHistoryChipType =
  (typeof SalaryHistoryType)[keyof typeof SalaryHistoryType];

export type SchedulePaymentStatusType =
  (typeof MUSANED_PAYMENT_STATUS)[keyof typeof MUSANED_PAYMENT_STATUS];

const EmployeeSalaryHistory = ({route}) => {
  const {chip, index} = route?.params;
  const {
    fetchData,
    fetchScheduledData,
    handleChipPress,
    selectedChip,
    navigation,
    groupingFunction,
    getAmountColor,
    getFormattedScheduledStatus,
    filterSheetRef,
    statusFilters,
    cancelStatusFilters,
    handleFilterSave,
    version,
    isSchedulePaymentEnabled,
  } = useController({chip, index});
  const userWallets = useSelector(getUserWallets);
  const viewStyle = useStyle(styles);

  const renderTransactionItem = useCallback(
    (item: any, index: number, section: Section<any>) => {
      const isFirst = index === 0;
      const isLast = index === section.data.length - 1;
      const containerStyle = [
        viewStyle.itemContainer,
        isFirst && {
          borderTopLeftRadius: AppStylesV2.page_padding,
          borderTopRightRadius: AppStylesV2.page_padding,
        },
        isLast && {
          borderBottomStartRadius: AppStylesV2.page_padding,
          borderBottomEndRadius: AppStylesV2.page_padding,
          marginBottom: 16,
        },
      ];
      return (
        <CellView
          id={item?.transactionReferenceId?.toString()}
          title={item?.counterpartPartyNameEn}
          subtitle={Util.Functions.GetTxnType(
            item?.transactionRequestType,
            false
          )}
          status={formatDate(item?.transactionDateAndTime)}
          amount={item?.amount?.value}
          amountColor={getAmountColor(item?.transactionType)}
          avatar={{
            badgeIconName: 'UrpayBadge',
            text: item?.counterpartPartyNameEn,
            backgroundColor: item?.icon?.bg,
            textColor: item?.icon?.color,
          }}
          onPress={() =>
            navigation.navigate(PRV_Routes.TRANSACTIONS.TRANSACTIONS_DETAILS, {
              walletNumber: userWallets?.[0]?.id,
              referenceId: item?.transactionReferenceId,
              txnType: item.transactionRequestType,
            })
          }
        />
      );
    },
    [navigation, userWallets, getAmountColor, viewStyle.itemContainer]
  );

  const renderScheduledItem = useCallback(
    (item: any) => (
      <ScheduledPaymentCard
        item={item}
        getFormattedScheduledStatus={getFormattedScheduledStatus}
        navigation={navigation}
      />
    ),
    [navigation, getFormattedScheduledStatus]
  );

  const scheduledIdleView = useMemo(
    () => (
      <View style={{flex: 1}}>
        <ScreenListView
          fetchData={fetchScheduledData}
          renderItem={renderScheduledItem}
          version={version}
          refreshable={true}
          emptyView={
            <EmptyView
              iconName="Schedule#revamp"
              titleKey={{key: 'neopMusaned.EmptySch.Title'}}
              subTitleKey={{key: 'neopMusaned.EmptySch.Description'}}
              {...(isSchedulePaymentEnabled
                ? {
                    cta: {
                      iconName: 'transfer#LocalTransfer',
                      label: {key: 'SchedulePayment.Button'},
                      onPress: () =>
                        navigation.navigate(
                          PRV_Routes.MUSAND.SCHEDULE_EMPLOYEES_LIST
                        ),
                    },
                  }
                : {})}
            />
          }
          errorView={
            <ErrorView
              iconName="Warning2"
              titleLabel={{key: 'neopMusaned.Technical.Title'}}
              subTitleLabel={{key: 'neopMusaned.Technical.Description'}}
            />
          }
        />
      </View>
    ),
    [fetchScheduledData, renderScheduledItem, version, navigation]
  );

  const chipsList: IChoiceChipProps<any>[] = useMemo(
    () => [
      {
        label: {key: 'Transactions.Tab'},
        payload: SalaryHistoryType.TRANSACTIONS,
      },
      {label: {key: 'Scheduled.Tab'}, payload: SalaryHistoryType.SCHEDULED},
    ],
    []
  );

  return (
    <ScreenWithSectionList<any>
      headerProps={{
        headerLabel: {key: 'neopMusaned.EmpPayLi.Title'},
        subTitleLabel: {key: 'neopMusaned.EmpPayLi.Description'},
        closeIndicator: 'POP',
      }}
      refreshable={true}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderTransactionItem}
      isIdel={selectedChip === SalaryHistoryType.SCHEDULED}
      idleView={scheduledIdleView}
      emptyViewProps={{
        iconName:
          selectedChip === SalaryHistoryType.TRANSACTIONS
            ? 'Transfer#revamp'
            : 'Schedule#revamp',
        titleKey: {
          key:
            selectedChip === SalaryHistoryType.TRANSACTIONS
              ? 'neopMusaned.EmptySt.Title'
              : 'neopMusaned.EmptySch.Title',
        },
        subTitleKey: {
          key:
            selectedChip === SalaryHistoryType.TRANSACTIONS
              ? 'neopMusaned.EmptySt.Description'
              : 'neopMusaned.EmptySch.Description',
        },
        ...(selectedChip === SalaryHistoryType.TRANSACTIONS
          ? {
              cta: {
                iconName: 'transferIcon',
                label: {key: 'MakeATransaction.Button'},
                onPress: () =>
                  navigation.navigate(PRV_Routes.MUSAND.PAY_ALL_SALARIES),
              },
            }
          : isSchedulePaymentEnabled
            ? {
                cta: {
                  iconName: 'transfer#LocalTransfer',
                  label: {key: 'SchedulePayment.Button'},
                  onPress: () =>
                    navigation.navigate(
                      PRV_Routes.MUSAND.SCHEDULE_EMPLOYEES_LIST
                    ),
                },
              }
            : {}),
      }}
      errorViewProps={{
        iconName: 'Warning2',
        titleLabel: {key: 'neopMusaned.Technical.Title'},
        subTitleLabel: {key: 'neopMusaned.Technical.Description'},
      }}
      bannerProps={{
        component: (
          <SegmentControl
            chipsList={chipsList}
            selectedIndex={selectedChip === SalaryHistoryType.SCHEDULED ? 1 : 0}
            onSelectionChange={(_index, payload) => handleChipPress(payload)}
          />
        ),
        style: viewStyle.segmentBanner,
      }}
      filter={selectedChip}
      version={version}>
      {selectedChip === SalaryHistoryType.SCHEDULED && (
        <View style={viewStyle.filterContanier}>
          <Text
            label={{key: 'neopMusaned.EmpPayLi.Section'}}
            color={viewStyle.sectionHeaderColor}
            style={viewStyle.sectionHeader}
          />
          <Button
            label={{key: 'Filter.Button'}}
            iconName="Filter2"
            type="hero_default_1"
            onPress={() => filterSheetRef.current?.open()}
            style={{marginHorizontal: 0, paddingHorizontal: 0}}
          />
        </View>
      )}
      <ScheduledStatusFilterSheet
        ref={filterSheetRef}
        selectedStatuses={statusFilters}
        onCancel={cancelStatusFilters}
        onSave={handleFilterSave}
      />
    </ScreenWithSectionList>
  );
};

export default EmployeeSalaryHistory;
