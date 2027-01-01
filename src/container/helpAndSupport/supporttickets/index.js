// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { StyleSheet, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import API from '../../../api';
import { SetToast } from 'urpay/redux/redux.actions';
import { AppHeader } from '../../../components/AppHeaderV2';
import { SwitcherTabs } from '../../../components/TabsV2/switcherTabs';
import SupportTicketList from './components/SupportTicketList';
import { ActivityIndicator } from '../../../components/ActivityIndicator';
import { PrivateRoutes as PRV_Routes } from '../../../routes/RoutesList';
import type { UserTicket } from '../../../api/helpAndSupport.types';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

const LIMIT = 10;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    tabs: {
      marginTop: 5,
      marginLeft: 16,
      marginRight: 16,
    },
    list: {},
  });

const SupportTickets = (): React$Node => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { navigate } = useNavigation();
  const [currentTab, setCurrentTab] = React.useState(0);
  const [caseList, setCaseList] = React.useState<UserTicket[]>([]);
  const [submitting, setSubmitting] = React.useState(true);

  const totalRecords = React.useRef(0);
  const currentOffset = React.useRef(0);
  const currentCount = React.useRef(0);
  const currentIndex = React.useRef(currentTab);

  useFocusEffect(
    React.useCallback(() => {
      totalRecords.current = 0;
      currentOffset.current = 0;
      currentCount.current = 0;
      setCaseList([]);
      getCaseList(currentTab, currentOffset.current);
    }, [currentTab])
  );

  const getCaseList = async (index: number, offset: number = 0) => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.HelpAndSupport.getTicketList({
        statusCategory: index === 0 ? 'Opened' : 'Completed',
        offset,
        limit: LIMIT,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        totalRecords.current = response.body?.totalCount;
        currentOffset.current = currentOffset.current + 1;
        currentCount.current =
          currentCount.current + response?.body?.caseRecords.length;

        if (
          response?.body?.caseRecords !== null &&
          response?.body?.caseRecords.length > 0
        ) {
          const convertedData = response?.body?.caseRecords.map((record) => {
            const obj = {};
            record.forEach((item) => {
              obj[item.key] = item.value;
            });
            return obj;
          });
          filteredData(convertedData);
        }
      }
    } catch (e) {
      if (e?.errorCode === 'E219030') {
        setCaseList([]);
      }
    } finally {
      setSubmitting(false);
    }
  };
  const options = React.useMemo(() => {
    return [t('Opened.Tab'), t('Completed.Tab')];
  }, []);
  const currentTabIdx = (index: number) => {
    setCaseList([]);
    totalRecords.current = 0;
    currentOffset.current = 0;
    currentCount.current = 0;
    setCurrentTab(index);
  };

  const navigateToDetails = (ticketId: string, date: string) => {
    navigate(PRV_Routes.HELP_AND_SUPPORT.TICKET_DETAILS, {
      caseNumber: ticketId,
      creationDate: date,
    });
  };

  const filteredData = (list: UserTicket[]) => {
    setCaseList((items) => [...items, ...list]);
  };

  const onEndReached = async () => {
    if (totalRecords.current > currentCount.current) {
      await getCaseList(currentTab, currentOffset.current);
    }
  };
  const renderContent = () => {
    if (submitting && !caseList.length) {
      return (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.ac7a72ff-f69c-4e13-b0a9-27a2878cbd2b'
          )}
        />
      );
    } else {
      return (
        <SupportTicketList
          {...getTestId(
            'SupportTicketList.001e78b3-f19b-4ab2-8cac-379bfb94754e'
          )}
          data={caseList}
          navigateToDetails={navigateToDetails}
          onEndReached={onEndReached}
        />
      );
    }
  };

  return (
    <View
      {...getTestId('View.eecfd0f3-2444-422f-8469-24e0f64dcc5b')}
      style={styles.container}
    >
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('Help.MyTickets.Header')}
        headercolor={AppStylesV2.content_heading}
        rightIcon={[
          {
            icon: 'Cancel',
            type: 'icon',
            action: () => navigate('helpAndSupport'),
          },
        ]}
      />
      <View
        {...getTestId('View.4433c770-392b-410a-94ee-35a9b559f802')}
        style={styles.tabs}
      >
        <SwitcherTabs
          {...getTestId('SwitcherTabs.69248be7-3318-46cb-a9ed-7d841ea00a4f')}
          activeTab={currentTab}
          items={options}
          onPress={currentTabIdx}
          style={{
            marginTop: 24,
            marginBottom: 32,
          }}
        />
      </View>
      {renderContent()}
    </View>
  );
};
export default SupportTickets;
