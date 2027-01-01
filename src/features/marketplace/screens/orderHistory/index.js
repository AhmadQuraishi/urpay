//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useCallback} from 'react';
import {EmptyView} from 'src/components/emptyView';
import {ListView} from 'src/components/ListView';
import OrderCard from 'src/features/marketplace/digital/components/OrderCard';
import {ScreenContainer} from 'src/features/marketplace/digital/components/ScreenContainer';
import styles from './styles';
import useController from './useController';
import {useRoute} from '@react-navigation/core';
import type {Node} from 'react';
import Text from 'src/components/TextV2/TextV2';
import {PageSpace} from 'urpay/components';

type Props = {
  isHelpCenterRoute?: boolean,
  onItemSelect?: (item: any) => Promise<void> | void,
  customListHeaderTitle?: string,
  customHeaderTitle?: string,
  onOrderSelected?: (order: any) => void,
  onCancelPress?: () => void,
  status?: Array<'complete' | 'canceled' | 'refunded'>,
};

const MarketPlacePastOrders = (componentProps: Props = {}): Node => {
  const routeParams = useRoute<Props>();
  // Merge component props with route params (component props take priority)
  const params = {...routeParams, ...componentProps};

  const {t, cartButton, ordersList, getOrders} = useController(params?.status);

  // Build endActions array for ScreenContainer header
  const endActions = React.useMemo(() => {
    const actions = [];
    if (params?.onCancelPress) {
      actions.push({
        icon: 'Cancel',
        onPress: params.onCancelPress,
      });
    }
    if (!params?.isHelpCenterRoute && cartButton) {
      actions.push(cartButton);
    }
    return actions.length > 0 ? actions : undefined;
  }, [params?.onCancelPress, params?.isHelpCenterRoute, cartButton]);

  const renderItem = React.useCallback(
    ({item}) => {
      const shipmentStatuses =
        item?.items?.map((shipment) => shipment.shipment_status) || [];
      return (
        <OrderCard
          {...getTestId('OrderCard.c2d2d224-45c2-4337-9af3-73e687763608')}
          order={item}
          shipmentStatuses={shipmentStatuses}
          onOrderSelected={params?.onOrderSelected}
          {...params}
        />
      );
    },
    [params]
  );

  const EmptyOrders = React.useCallback(() => {
    return (
      <EmptyView
        {...getTestId('EmptyView.4e9b7cf7-2656-4e60-958c-53d11599b2ce')}
        icon={{
          name: 'PastOrdersList2',
          iconSize: 56,
          withBackground: true,
          fill: 'transparent',
        }}
        title={t('Digitals.Empty.Title')}
        description={t('Digitals.Empty.Description')}
      />
    );
  }, []);

  const renderHeader = useCallback(() => {
    return (
      <>
        <Text size="24" weight="bold">
          {params?.customListHeaderTitle}
        </Text>
        <PageSpace />
      </>
    );
  }, [params?.customListHeaderTitle]);

  return (
    <ScreenContainer
      {...getTestId('ScreenContainer.6dffb0b6-b4a9-4976-aadb-a9c1dd28ad6c')}
      title={params?.customHeaderTitle ?? t('Digitals.History.Header')}
      withBack
      endActions={endActions}>
      <ListView
        {...getTestId('ListView.43238d9c-4304-4b2f-90ca-1b8c61c3a46b')}
        data={ordersList}
        onRefresh={getOrders}
        isScrollEnabled={true}
        renderComponent={renderItem}
        renderHeader={!!params?.customListHeaderTitle && renderHeader}
        listStyle={styles.list}
        listContainerStyle={styles.listContainer}
        onLoadMore={getOrders}
        keyExtractor={(item) => item.increment_id}
        isNoLineSeperater={true}
        isSectionList={false}
        ListEmptyComponent={EmptyOrders}
      />
    </ScreenContainer>
  );
};

export default MarketPlacePastOrders;
