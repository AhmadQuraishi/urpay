import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import SkeletonBase from 'src/v2/components/atoms/base/skeletonBase';
import styles from './styles';

const FeaturedProductCardSkeleton: React.FC = () => {
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.container}>
      <SkeletonBase
        borderRadius={16}
        skeletonShape={
          <View>
            <View style={viewStyle.image} />
            <View style={viewStyle.info}>
              <View style={viewStyle.titleLine} />
              <View style={viewStyle.subtitleLine} />
              <View style={viewStyle.priceLine} />
            </View>
          </View>
        }
      />
    </View>
  );
};

export default React.memo(FeaturedProductCardSkeleton);
