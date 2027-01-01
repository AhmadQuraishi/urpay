import React from 'react';
import {StyleSheet, View, Dimensions} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {useTheme} from 'src/Theme/useTheme';

const RankSectionSkeleton = () => {
  const {AppStylesV2} = useTheme();
  const dimension = Dimensions.get('window');
  const height = dimension.height / 2;

  return (
    <SkeletonPlaceholder
      backgroundColor={`${AppStylesV2.content_disabled}33`}
      highlightColor={`${AppStylesV2.content_disabled}`}>
      <View
        style={{
          height,
          paddingTop: AppStylesV2.page_padding,
          paddingHorizontal: 16,
          backgroundColor: AppStylesV2.background_action,
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
          overflow: 'hidden',
          justifyContent: 'center',
        }}>
        {/* Top 3 Skeletons */}
        <View style={styles.metricsRow}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={{alignItems: 'center'}}>
              <View
                style={{
                  width: i === 1 ? 135 : 110,
                  height: i === 1 ? 135 : 110,
                  borderRadius: 100,
                  marginBottom: 10,
                  backgroundColor: `${AppStylesV2.content_disabled}`,
                }}
              />
              <View
                style={{
                  width: 60,
                  height: 16,
                  borderRadius: 4,
                  backgroundColor: `${AppStylesV2.content_disabled}`,
                  marginBottom: 4,
                }}
              />
              <View
                style={{
                  width: 80,
                  height: 14,
                  borderRadius: 4,
                  backgroundColor: `${AppStylesV2.content_disabled}`,
                }}
              />
            </View>
          ))}
        </View>

        {/* Button Skeleton */}
        <View
          style={{
            position: 'absolute',
            bottom: AppStylesV2.page_padding,
            left: AppStylesV2.page_padding,
            right: AppStylesV2.page_padding,
            height: 48,
            borderRadius: 8,
            backgroundColor: `${AppStylesV2.content_disabled}`,
          }}
        />
      </View>
    </SkeletonPlaceholder>
  );
};

export default RankSectionSkeleton;

const styles = StyleSheet.create({
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
