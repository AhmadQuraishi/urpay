// @flow
import type {Node} from 'react';
import React, {useEffect} from 'react';
import {ListView} from 'src/components/ListView';
import {GroupItem} from './GroupItem';
import {StyleSheet} from 'react-native';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {EmptyGroupList} from './EmptyGroupList';
import {useGroupsList} from '../../hooks';
import type {GroupStatusType} from '../../api/splitwise.types';
import {GROUP_STATUS} from '../../constants';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
type Props = {
  groupStatus: GroupStatusType,
  setTransactionsValues: (trans: {
    totalToPay: number,
    totalToReceive: number,
    loading: boolean,
  }) => void,
};

export const GroupList = ({
  setTransactionsValues,
  groupStatus = GROUP_STATUS.ACTIVE,
}: Props): Node => {
  const {totalToPay, totalToReceive, loading, list, icons, loadMore, refresh} =
    useGroupsList(groupStatus);
  const {AppStylesV2} = useTheme();
  const _styles = useStyle(styles);

  useEffect(() => {
    setTransactionsValues?.({
      loading: loading && isNaN(totalToPay),
      totalToPay,
      totalToReceive,
    });
  }, [loading, totalToPay, totalToReceive]);
  return (
    <ListView
      data={list}
      keyExtractor={(item) => item.groupId}
      isNoLineSeperater={true}
      renderComponent={({item}) => <GroupItem data={item} icons={icons} />}
      isScrollEnabled={true}
      listContainerStyle={_styles.container}
      listStyle={{backgroundColor: AppStylesV2.bg_color_1}}
      isDark={true}
      asFlatList={true}
      ListEmptyComponent={
        loading ? (
          <ActivityIndicator />
        ) : (
          <EmptyGroupList isActive={groupStatus === GROUP_STATUS.ACTIVE} />
        )
      }
      onRefresh={refresh}
      onLoadMore={loadMore}
    />
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.bg_color_1,
      paddingBottom: 20,
    },
  });
