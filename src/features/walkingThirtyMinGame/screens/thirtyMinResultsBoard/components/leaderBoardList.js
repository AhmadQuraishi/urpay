import React from 'react';
import ScrollViewWithRefresh from 'src/components/ScreenWithRefresh';
import {useTheme} from 'src/Theme/useTheme';
import ResultCard from './resultCard';
import LeaderBorderHeader from './leaderBorderHeader';

const LeaderBoardList = ({
  data,
  userData,
  hasData,
  onRefreshList,
  isRefreshing,
}) => {
  const {AppStylesV2} = useTheme();

  return (
    <ScrollViewWithRefresh
      data={data}
      isNoLineSeperater={true}
      onRefresh={onRefreshList}
      keyExtractor={(item) => item.expenseId}
      renderComponent={(props, index) => {
        return <ResultCard {...props.item} />;
      }}
      isScrollEnabled={true}
      renderHeader={
        <LeaderBorderHeader
          currentRank={userData.currentRank}
          kilometersWalked={userData.kilometersWalked}
          hasRank={hasData}
          hasData={data.length > 0 ? true : false}
        />
      }
      onLoadMore={() => {}}
      ListEmptyComponent={<></>}
      listStyle={{
        backgroundColor: AppStylesV2.background_default,
      }}
      isRefreshing={isRefreshing}
      isDark={true}
      asFlatList={true}
      bgColor={AppStylesV2.background_default}
      animationPositionTop={0}
    />
  );
};

export default LeaderBoardList;
