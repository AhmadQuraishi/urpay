// @flow

import * as React from 'react';
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import {View} from 'react-native';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const MarketPlaceCartTotalBoxSkelton = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  return (
    <View
      
      style={styles.container}>
      <SkeletonPlaceholder
        
        borderRadius={4}
        backgroundColor={AppStylesV2.skeleton_primary}>
        <SkeletonPlaceholder.Item
          
          width={72}
          height={10}
          marginBottom={15}
        />
        <SkeletonPlaceholder.Item
          
          width={131}
          height={10}
        />
      </SkeletonPlaceholder>
    </View>
  );
};

export default MarketPlaceCartTotalBoxSkelton;
