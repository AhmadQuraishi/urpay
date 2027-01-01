import React from 'react';
import {View} from 'react-native';
import CellView from 'src/v2/components/molecules/cellView';

const LeaderboardSkeleton: React.FC = () => (
  <View style={{marginHorizontal: 16}}>
    <CellView
      skeleton={true}
      title=""
      subtitle2=""
      subtitle=""
      cellViewStyle={{height: 70}}
      id="leaderboard-skeleton"
    />
  </View>
);

export default React.memo(LeaderboardSkeleton);
