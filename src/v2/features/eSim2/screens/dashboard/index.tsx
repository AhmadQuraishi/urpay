import React, { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { LastPurchasedESimCard } from '../../components/LastPurchasedESimCard';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import CellView from 'src/v2/components/molecules/cellView';
import Header from 'src/v2/components/atoms/header';
import { formatDateLocalized } from 'src/util/dateUtil';
import {
  getESimAvatarProps,
  getPackageDisplayName,
} from '../../utils/functions';
import { Section } from 'src/v2/components/organisms/screenSectionList/types';
import { useController } from './controller';

const ESim2Dashboard = () => {
  const navigation = useNavigation<any>();
  const { fetchData, groupingFunction, handleStartNewESim } = useController();

  const handleItemPress = useCallback(
    (item: any) => {
      navigation.navigate(PrivateRoutes.ESIM2.ORDER_DETAILS, {
        orderReference: item.transactionReferenceId,
      });
    },
    [navigation]
  );

  const formatDate = useCallback((date?: string) => {
    if (!date) return '';
    return formatDateLocalized(date, false, true);
  }, []);

  const renderItem = useCallback(
    (item: any, index: number, section: Section<any>) => {
      if (typeof item === 'string') {
        return (
          <Header
            label={{ key: item }}
            headerStyle="DEFAULT"
            style={{ paddingHorizontal: 16, paddingTop: 16 }}
          />
        );
      }
      if (section.index === 0) {
        return <LastPurchasedESimCard transaction={item} />;
      }
      return (
        <CellView
          key={item.transactionReferenceId ?? `item-${index}`}
          id={item.transactionReferenceId ?? ''}
          onPress={() => handleItemPress(item)}
          avatar={getESimAvatarProps(item)}
          title={item.counterpartBeneficiaryName ?? ''}
          //title={getPackageDisplayName(item)}
          subtitle={formatDate(item.transactionDateAndTime)}
          subtitleSize="XS"
          withArrow={true}
        />
      );
    },
    [handleItemPress, formatDate]
  );

  return (
    <ScreenWithSectionList<any>
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: { key: 'neopC&P.eSIM.Title1' },
        subTitleLabel: { key: 'neopC&P.eSIM.Des2' },
        rightActions: [
          {
            iconName: 'plus',
            iconSize: 18,
            onPress: handleStartNewESim,
          },
          // {
          //     iconName: 'history', // Using history icon for legacy view
          //     iconSize: 18,
          //     onPress: () => navigation.navigate(PrivateRoutes.TELECOM.ESIM.ORDERS as never)
          // }
        ],
      }}
      // headerView={headerView}
      refreshable={true}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderItem}
      emptyViewProps={{
        iconName: 'eSim_eSIM',
        iconSize: 52,
        titleKey: { key: 'neopC&P.EmotyESIM.Title' },
        subTitleKey: { key: 'neopC&P.EmotyESIM.Description' },
        cta: {
          label: { key: 'AddeSIM.Button' },
          iconName: 'plus',
          onPress: handleStartNewESim,
        },
      }}
      errorViewProps={{
        iconName: 'error',
        titleLabel: { key: 'neopC&P.eSIM.Title1' },
        subTitleLabel: { key: 'Esim.Order.Tite' },
      }}
    />
  );
};

export default ESim2Dashboard;
