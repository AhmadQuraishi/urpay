//@flow
import * as React from 'react';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {ActivityIndicator, FlatList, View} from 'react-native';

import {EmptyView} from 'src/components/emptyView';
import {Tabs} from 'src/components/TabsV2/tabs';
import Screen from 'src/features/sadad/components';
import {InstructionsModal} from 'src/features/transactionsGame/components';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import {PrizeBanner, TransactionItem, PrizeItem} from './components';
import styles from './styles';
import {useController} from './useController';
import {Util} from 'src/util';
import {EntitlementWrapper} from 'src/components/entitlementWrapper';
import {GAME_TYPE} from 'src/features/transactionsGame/util/constants';

const TransactionsGamesList = (): React.Node => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const {
    tabs,
    games,
    activeTab,
    setActiveTab,
    loading,
    loadingMore,
    refreshing,
    onLoadMore,
    onRefresh,
    modalRef,
    prizeInfo,
    availableAttempts
  } = useController();

  const renderItem = useCallback(
    ({item, index}: any) => {
      if (item.gameType === GAME_TYPE.PRIZE) {
        return (
          <PrizeItem
            index={index}
            item={item}
            tab={activeTab}
            baseThreshold={prizeInfo.prizeSpendingThreshold}
          />
        );
      }
      else{
        return <TransactionItem index={index} item={item} tab={activeTab} />;
      }
    },
    [activeTab, prizeInfo.prizeSpendingThreshold]
  );

  const listFooterComponent = useCallback(() => {
    if (loadingMore) {
      return (
        <View style={style.indicator}>
          <ActivityIndicator />
        </View>
      );
    }
  }, [loadingMore, style.indicator]);

  const listEmptyComponent = useCallback(() => {
    if (refreshing) {
      return null;
    }
    if (loading) {
      return (
        <View style={style.indicator}>
          <ActivityIndicator />
        </View>
      );
    }
    return (
      <EmptyView
        title={
          activeTab === 0
            ? t('Cards.NPendingCah.Title1')
            : t('Cards.NPendingCah.Title2')
        }
        description={
          activeTab === 0
            ? t('Cards.NPendingCah.Des1')
            : t('Cards.NPendingCah.Des2')
        }
        containerStyle={style.emptyView}
        icon={{
          name: 'Database',
          iconSize: 56,
          withBackground: true,
          fill: AppStylesV2.content_disabled,
        }}
      />
    );
  }, [AppStylesV2, activeTab, loading, refreshing, style, t]);

  return (
    <Screen
      withPadding={false}
      headerText={t('neoCards.ProgressD.Header')}
      rightIcon={[
        {
          icon: 'InfoBlank',
          action: () => modalRef.current?.open?.('top'),
        },
      ]}>
      <EntitlementWrapper
        pageKey={Util.Constants.ITEM_ENTITLEMENTS.TRANSACTIONS_PRIZE}>
        <PrizeBanner info={prizeInfo} availableAttempts={availableAttempts} />
      </EntitlementWrapper>
      <Tabs
        activeTab={activeTab}
        onPress={setActiveTab}
        height={38}
        items={tabs}
        type={'wrap'}
        style={style.tabs}
      />
      <FlatList
        refreshing={refreshing}
        onRefresh={onRefresh}
        onEndReached={onLoadMore}
        ListFooterComponent={listFooterComponent}
        ListEmptyComponent={listEmptyComponent}
        key={activeTab}
        data={games}
        renderItem={renderItem}
        contentContainerStyle={style.list}
      />
      <InstructionsModal modalRef={modalRef} />
    </Screen>
  );
};

export default TransactionsGamesList;
