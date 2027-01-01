//@flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {FlatList, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {ActivityIndicator} from 'src/components/ActivityIndicator';
import style from './styles';

import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {memo, useCallback} from 'react';
import {EmptyView} from 'src/components/emptyView';
import {CardTitle} from 'src/features/sadad/components';
import type {RenderItemProps} from '@react-native/virtualized-lists/Lists/VirtualizedList';
import TransactionItem from '../transactionItem';
import moment from 'moment/moment';
import languageUtil from 'src/util/languageUtil';
import type {IncomingHoldTransactionType} from 'src/api/walletMng.types';
import {PageSpace} from 'src/components';
import {useController} from './useController';

const IncomingHold = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {bottom = 0} = useSafeAreaInsets();
  const {t} = useTranslation();

  const {transactions, refreshing, onLoadMore, onRefresh, loading} =
    useController();

  const renderItem = ({item}: RenderItemProps<IncomingHoldTransactionType>) => {
    const {
      holdAmount,
      transactionDate,
      lockType,
      counterpartPartyNameAr,
      counterpartPartyNameEn,
    } = item || {};
    return (
      <TransactionItem
        amount={{
          amount: holdAmount?.value,
          color: AppStylesV2.content_positive,
        }}
        title={t(`AccountDetails.Hold.${lockType}`)}
        subText={moment(transactionDate).format('DD/MM/YYYY')}
        rightText={languageUtil.translate({
          ar: counterpartPartyNameAr,
          en: counterpartPartyNameEn,
        })}
      />
    );
  };

  const listHeaderComponent = useCallback(() => {
    if (transactions?.length) {
      return (
        <CardTitle
          title={t('TransList.Hold.Title1')}
          titleSpace={0}
          titleStyle={styles.cardTitle}
        />
      );
    }
  }, [styles, t, transactions?.length]);

  const listEmptyComponent = useCallback(() => {
    if (refreshing) {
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
        title={t('TransList.InC.Title2')}
        description={t('TransList.InC.Des2')}
        icon={{
          name: 'CardGeneral',
          iconSize: 56,
          withBackground: false,
          fill: AppStylesV2.content_paragraph,
        }}
      />
    );
  }, [AppStylesV2, loading, refreshing, styles, t]);

  const itemSeparatorComponent = () => {
    return <PageSpace size={12} />;
  };

  return (
    <FlatList
      refreshing={refreshing}
      onRefresh={onRefresh}
      onEndReached={onLoadMore}
      ListHeaderComponent={listHeaderComponent}
      ListEmptyComponent={listEmptyComponent}
      data={transactions}
      renderItem={renderItem}
      ItemSeparatorComponent={itemSeparatorComponent}
      contentContainerStyle={{
        flexGrow: 1,
        paddingHorizontal: AppStylesV2.page_padding,
        paddingBottom: bottom + 110,
      }}
    />
  );
};

export default memo(IncomingHold);
