import React from 'react';
import {View} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {style} from './style';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const LeaderBoardSkeleton = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <SkeletonPlaceholder
      backgroundColor={`${AppStylesV2.content_disabled}33`}
      highlightColor={`${AppStylesV2.content_disabled}`}>
      <View
        style={[
          styles.cardSkeleton,
          styles.card,
          {backgroundColor: AppStylesV2.background_light},
        ]}>
        <View style={styles.rowSkeleton}>
          {/* Rank Number */}
          <View style={styles.rankSkeleton} />

          {/* Avatar Circle */}
          <View style={styles.avatarSkeleton} />

          {/* Name Block */}
          <View style={styles.nameContainerSkeleton}>
            <View style={styles.nameSkeleton} />
          </View>
        </View>

        {/* Score and Icon */}
        <View style={styles.scoreRowSkeleton}>
          <View style={styles.scoreSkeleton} />
          <View style={styles.iconSkeleton} />
        </View>
      </View>
    </SkeletonPlaceholder>
  );
};

export default LeaderBoardSkeleton;
