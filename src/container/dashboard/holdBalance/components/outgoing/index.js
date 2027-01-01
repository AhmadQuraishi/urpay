//@flow
import * as React from 'react';
import {FlatList, View} from 'react-native';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {memo, useCallback, useRef} from 'react';
import type {OutgoingHoldTransactionType} from 'src/api/walletMng.types';
import {EmptyView} from 'src/components/emptyView';
import {CardTitle} from 'src/features/sadad/components';
import type {RenderItemProps} from '@react-native/virtualized-lists/Lists/VirtualizedList';
import TransactionItem from '../transactionItem';
import {Util} from 'src/util';
import {PageSpace} from 'src/components';
import ButtonV2 from 'src/components/ButtonV2';
import {useController} from './useController';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import SupportContactModal from '../supportContactModal';

type Props = {
  onSetBalance: (number) => any,
};

const OutgoingHold = (props: Props): React.Node => {
  const {
    refreshing,
    transactions,
    loading,
    loadingMore,
    onRefresh,
    onLoadMore,
    unsettledAmount,
    onAddMoney,
    availableBalance,
  } = useController(props);

  const modalRef = useRef<any>();

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const {bottom = 0} = useSafeAreaInsets();

  const renderItem = ({item}: RenderItemProps<OutgoingHoldTransactionType>) => {
    const {transactionRequestType, amount} = item || {};
    return (
      <TransactionItem
        amount={{amount: amount?.value}}
        title={Util.Functions.GetTxnType(transactionRequestType)}
      />
    );
  };

  const listHeaderComponent = useCallback(() => {
    if (transactions?.length) {
      return (
        <CardTitle
          title={t('TransList.DueAmounts.Section1')}
          titleSpace={0}
          titleStyle={styles.cardTitle}
        />
      );
    }
  }, [styles, t, transactions?.length]);

  const listFooterComponent = useCallback(() => {
    if (unsettledAmount <= 0) {
      return null;
    }
    return (
      <>
        <CardTitle
          title={t('TransList.DueAmounts.Section2')}
          titleSpace={0}
          titleStyle={styles.cardTitle}
        />
        <TransactionItem
          amount={{amount: unsettledAmount}}
          title={t('TransList.DueAmounts.Label1')}
        />
        {loadingMore && (
          <View style={styles.indicator}>
            <ActivityIndicator />
          </View>
        )}
      </>
    );
  }, [unsettledAmount, loadingMore, styles, t]);

  const listEmptyComponent = useCallback(() => {
    if (refreshing || unsettledAmount > 0) {
      return null;
    }
    if (loading) {
      return (
        <View style={styles.indicator}>
          <ActivityIndicator />
        </View>
      );
    }
    return (
      <EmptyView
        title={t('TransList.OutG.Title1')}
        description={t('TransList.OutG.Des1')}
        icon={{
          name: 'CardGeneral',
          iconSize: 56,
          withBackground: false,
          fill: AppStylesV2.content_paragraph,
        }}
      />
    );
  }, [AppStylesV2, loading, refreshing, styles, t, unsettledAmount]);

  const itemSeparatorComponent = () => {
    return <PageSpace size={12} />;
  };

  const keyExtractor = useCallback(
    (item: any) => item.transactionRequestId,
    []
  );

  return (
    <>
      <FlatList
        refreshing={refreshing}
        onRefresh={onRefresh}
        onEndReached={onLoadMore}
        ListHeaderComponent={listHeaderComponent}
        ListFooterComponent={listFooterComponent}
        ListEmptyComponent={listEmptyComponent}
        ItemSeparatorComponent={itemSeparatorComponent}
        keyExtractor={keyExtractor}
        data={transactions}
        renderItem={renderItem}
        contentContainerStyle={[styles.list, {paddingBottom: bottom + 150}]}
      />
      <View style={[styles.buttons, {bottom: bottom || 10}]}>
        <ButtonV2
          action={() => modalRef.current?.open('top')}
          type={'secondary'}
          label={t('CallCustomerCare.Button')}
        />
        {availableBalance < 0 && (
          <>
            <PageSpace size={8} />
            <ButtonV2 action={onAddMoney} label={t('SettleNow.Button')} />
          </>
        )}
      </View>
      <SupportContactModal modalRef={modalRef} />
    </>
  );
};

export default memo(OutgoingHold);
