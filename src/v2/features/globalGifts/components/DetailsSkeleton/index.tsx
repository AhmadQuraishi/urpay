import React, {useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import SkeletonBase from 'src/v2/components/atoms/base/skeletonBase';
import styles from './styles';

type IDetailsSkeletonProps = {
  withImage?: boolean;
  cardsCount?: number;
};

const DetailsSkeleton: React.FC<IDetailsSkeletonProps> = ({
  withImage = false,
  cardsCount = 3,
}) => {
  const viewStyle = useStyle(styles);

  const cards = useMemo(
    () => Array.from({length: cardsCount}, (_, index) => index),
    [cardsCount]
  );

  return (
    <SkeletonBase
      borderRadius={16}
      skeletonShape={
        <View style={viewStyle.container}>
          {withImage && <View style={viewStyle.image} />}
          {cards.map(index => (
            <View key={index} style={viewStyle.card}>
              <View style={viewStyle.titleLine} />
              <View style={viewStyle.line} />
              <View style={viewStyle.shortLine} />
            </View>
          ))}
        </View>
      }
    />
  );
};

export default React.memo(DetailsSkeleton);
