// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useFocusEffect } from '@react-navigation/core';
import _ from 'lodash';

import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import { AppHeader } from '../../components/AppHeaderV2';
import PageContainer from '../../components/PageContainer';
import NotificationsTabs from './components/NotificationsTabs/NotificationsTabs';
import TransactionsTab from './components/TransactionsTab';
import PromotionsTab from './components/PromotionsTab';
import { useTheme } from 'src/Theme/useTheme';

const NOTIFICATIONS_TABS = (t) => [
  {
    id: 'TRANSACTIONS',
    name: t('Transactions.Tab'),
    component: TransactionsTab,
  },
  {
    id: 'PROMOTIONS',
    name: t('Promotions.Tab'),
    component: PromotionsTab,
  },
];

const Notifications = ({ navigation }) => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const Tabs = NOTIFICATIONS_TABS(t);
  const [activeTab, setActiveTab] = React.useState(Tabs[0].id);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(SetIsTabsShowing(false));
    }, [dispatch])
  );

  const goBack = () => navigation.goBack();

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.4880dd24-dfe2-42e0-af4c-fadf0c673aee')}
      withPadding={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
    >
      <AppHeader
        headerText={t('Notifications.Header')}
        withHeaderIcon={true}
        leftIcon={{ icon: 'ArrowLeft', action: goBack }}
      />
      <NotificationsTabs
        tabs={Tabs}
        activeTab={activeTab}
        handleTabChange={handleTabChange}
      />
      {Tabs.map(({ id, component: TabComponent }) => {
        if (id === activeTab) {
          return <TabComponent key={id} />;
        }
        return null;
      })}
    </PageContainer>
  );
};

export default Notifications;
