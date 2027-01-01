// @flow

import {View} from 'react-native';
import type {DigitalGiftTabsProps} from './types';
import * as React from 'react';
import {useCallback, useMemo, useState} from 'react';
import style from './styles';
import {useTranslation} from 'react-i18next';
import DMPListEmptyComponent from 'src/v2/features/marketplace/digital/components/DMPListEmptyComponent';
import api from 'urpay/api';
import Text from 'src/components/TextV2/TextV2';
import {SetToast} from 'src/redux/redux.actions/setToast';
import {useDispatch} from 'react-redux';
import DigitalGiftLandscapeCard from '../DigitalGiftLandscapeCard';
import {isFulfilled} from 'src/v2/features/marketplace/digital/util';
import type {GiftHistoryResType} from 'src/v2/features/marketplace/api/marketplace.types';
import {ListView} from 'src/components/ListView';
import {useStyle} from 'src/Theme/useStyle';
import MarketPlaceTabs from 'src/v2/features/marketplace/components/MarketPlaceTabs';

const DigitalGiftTabs: React$AbstractComponent<DigitalGiftTabsProps, any> =
  React.forwardRef(({onGiftsFetched, index}: DigitalGiftTabsProps, ref) => {
    const {t} = useTranslation();
    const [activeTab, setActiveTab] = React.useState(0);
    const [receivedGifts, setReceivedGifts] =
      useState<GiftHistoryResType | null>(null);
    const [sentGifts, setSentGifts] = useState<GiftHistoryResType | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const dispatch = useDispatch();
    const isSender = useMemo(() => activeTab === 1, [activeTab]);

    React.useImperativeHandle(ref, () => ({
      refresh,
      setActiveTab,
    }));

    const refresh = React.useCallback(async () => {
      setIsRefreshing(true);
      setReceivedGifts(null);
      setSentGifts(null);
      await getGifts();
      setIsRefreshing(false);
    }, []);

    React.useEffect(() => {
      getGifts();
    }, []);

    const getGifts = useCallback(async () => {
      const [sentGiftsPromiseResult, receivedGiftsPromiseResult] =
        (await Promise.allSettled([
          fetchGifts({fetchAsSender: true}),
          fetchGifts({fetchAsSender: false}),
        ]).catch((error) => {
          dispatch(SetToast(api.getErrorMessage(error.errorCode), 'danger'));
        })) ?? [];

      let totalGiftsCount = 0;

      if (isFulfilled(sentGiftsPromiseResult)) {
        const sentGiftsResponse = ((sentGiftsPromiseResult: any)?.value
          ?.body: GiftHistoryResType);
        setSentGifts(sentGiftsResponse);
        totalGiftsCount = sentGiftsResponse?.total_count ?? 0;
      }
      if (isFulfilled(receivedGiftsPromiseResult)) {
        const receivedGiftsResponse = ((receivedGiftsPromiseResult: any)?.value
          ?.body: GiftHistoryResType);
        setReceivedGifts(receivedGiftsResponse);
        totalGiftsCount += receivedGiftsResponse?.total_count ?? 0;
      }
      onGiftsFetched?.(totalGiftsCount);
    }, []);

    const styles = useStyle(style);

    const fetchGifts = useCallback(
      async ({
        fetchAsSender,
        pageSize = 5,
        currentPage = 1,
      }: {
        fetchAsSender: boolean,
        pageSize?: number,
        currentPage?: number,
      }) => {
        const response = await api.API_Calls.Store.getDMPGiftsHistory({
          isSender: fetchAsSender,
          pageSize,
          currentPage,
        });
        return response;
      },
      [],
    );

    const tabs = React.useMemo(() => {
      return [
        {
          text: t('Received.Tab'),
        },
        {
          text: t('Sent.Tab'),
        },
      ];
    }, []);

    const renderItem = ({item, index}: {item: any, index: number}) => {
      return (
        <DigitalGiftLandscapeCard
          
          index={index}
          item={item}
          isSender={isSender}
        />
      );
    };

    const renderEmptyComponent = () => {
      const styles = useStyle(style);
      if (isRefreshing) {
        return (
          <View
            
            style={styles.emptyView}
          />
        );
      }
      const title =
        activeTab === 0
          ? t('Gifts.EmptyState.Title1')
          : t('Gifts.EmptyState.Title2');

      const description =
        activeTab === 0
          ? t('Gifts.EmptyState.Decription1')
          : t('Gifts.EmptyState.Decription2');

      return (
        <DMPListEmptyComponent
          
          title={title}
          description={description}
          icon="warning-2-editable"
        />
      );
    };

    const onEndReach = async () => {
      const {search_criteria, total_count = 0} =
        (isSender ? sentGifts : receivedGifts) ?? {};
      const selectedTabGiftsCount =
        ((isSender ? sentGifts : receivedGifts) ?? {})?.items?.length ?? 0;

      if (search_criteria && total_count > selectedTabGiftsCount) {
        const moreGifts = await fetchGifts({
          fetchAsSender: isSender,
          currentPage: search_criteria.current_page + 1,
        }).catch((error) => {
          dispatch(SetToast(api.getErrorMessage(error.errorCode), 'danger'));
        });

        if (isSender) {
          setSentGifts({
            ...sentGifts,
            ...(moreGifts?.body ?? sentGifts ?? {}),
            items: [
              ...(sentGifts?.items ?? []),
              ...(moreGifts?.body?.items ?? []),
            ],
          });
        } else {
          setReceivedGifts({
            ...receivedGifts,
            ...(moreGifts?.body ?? receivedGifts ?? {}),
            items: [
              ...(receivedGifts?.items ?? []),
              ...(moreGifts?.body?.items ?? []),
            ],
          });
        }
      }
    };

    return (
      <View
        
        style={styles.container}>
        <View
          
          style={styles.pagePadding}>
          <Text
            
            size="20">
            {t('DigitalPro.Order.Section2')}
          </Text>
        </View>
        <View
          
          style={styles.tabsWrapper}>
          <MarketPlaceTabs
            
            items={tabs}
            onPress={setActiveTab}
            activeTab={activeTab}
            type={'scroll'}
            style={styles.tabsContainer}
            tabStyle={styles.tabStyle}
          />
          <ListView
            
            listStyle={styles.fullWidth}
            data={
              isSender ? sentGifts?.items ?? [] : receivedGifts?.items ?? []
            }
            isSectionList={false}
            isNoLineSeperater={true}
            renderComponent={(renderItem: any)}
            ListEmptyComponent={renderEmptyComponent}
            onLoadMore={onEndReach}
            keyExtractor={(item) => item?.order_id}
          />
        </View>
      </View>
    );
  });

export default DigitalGiftTabs;
