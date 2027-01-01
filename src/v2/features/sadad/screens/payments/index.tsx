import React, {useMemo, useState} from 'react';

import Header from 'src/v2/components/atoms/header';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';

import {useTheme} from 'src/Theme/useTheme';

import Filters from './components/filters';
import SadadBillsList from './components/sadadBills';
import TrafficViolations from './components/trafficViolations';
import {usePaymentController} from './useController';
import MokafaBanner from './components/mokafaBanner';
import {PaymentsContext} from './context';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import HOIBillsView from 'src/v2/features/sadad/screens/payments/components/hoiBills';

const PaymentsTab: React.FC = () => {
  const [search, setSearch] = useState('');

  const {AppStylesV2} = useTheme();

  const {
    tabs,
    activeTab,
    sort,
    filters,
    tabRef,
    filtersRef,
    isActive,
    refreshing,
    isMokafaBanner,
    isHidden,
    onRefresh,
    onSetTab,
    onAddBill,
    onApplyFilters,
    onScheduleBills,
    onOpenFilters,
  } = usePaymentController();

  const viewStyle = useStyle(styles);
  const Component = useMemo(() => {
    return {
      0: SadadBillsList,
      1: HOIBillsView,
      2: TrafficViolations,
    }[activeTab];
  }, [activeTab]);

  return (
    <ScreenWithScroll
      isRefresh={refreshing}
      onRefresh={onRefresh}
      disableBottomPadding
      style={viewStyle.style}
      refreshable={false}
      footerProps={{
        style: {paddingBottom: 0},
      }}
      bannerProps={
        isMokafaBanner
          ? {
              position: 'bottom',
              component: <MokafaBanner />,
            }
          : undefined
      }
      headerProps={{
        rightActions: [
          {iconName: 'CalendarII', onPress: onScheduleBills},
          {iconName: 'PlusII', onPress: onAddBill},
        ],
        closeIndicator: 'CUSTOM',
        type: 'default',
        leftComponent: (
          <Header label={{key: 'Payments.Header'}} headerStyle={'SCREEN'} />
        ),
      }}
      searchProps={{
        placeholderKey: 'SearchFor.Placeholder',
        onSearchChange: setSearch,
        onRightIcon: onOpenFilters,
        rightIcon: isHidden
          ? undefined
          : {
              fill: isActive
                ? AppStylesV2.primary
                : AppStylesV2.content_paragraph,
            },
      }}
      filterProps={{
        chipsList: tabs,
        initialIndex: activeTab,
        onPress: onSetTab,
      }}>
      <PaymentsContext.Provider
        value={{
          filters,
          sort,
          search,
          onApplyFilters,
        }}>
        <Component ref={tabRef} />
        <Filters ref={filtersRef} />
      </PaymentsContext.Provider>
    </ScreenWithScroll>
  );
};

export default PaymentsTab;
