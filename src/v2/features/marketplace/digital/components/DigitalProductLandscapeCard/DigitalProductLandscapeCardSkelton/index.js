//@flow

import * as React from 'react';
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import Card from 'src/components/CardV2';
import {style} from './styles';
import {View} from 'react-native';
import type {DigitalProductLandscapeCardSkeltonProps} from './types';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const DigitalProductLandscapeCardSkelton = ({
  withQuantityButtons = false,
  withReorderButton = true,
}: DigitalProductLandscapeCardSkeltonProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const renderCartButtonsPlaceholders = () => {
    return (
      <SkeletonPlaceholder borderRadius={4}>
        <View style={styles.flexRow}>
          <SkeletonPlaceholder.Item width={34} height={34} borderRadius={100} />
          <SkeletonPlaceholder.Item width={34} height={34} borderRadius={100} />
        </View>
      </SkeletonPlaceholder>
    );
  };

  return (
    <Card
      style={styles.mainContainer}
      backgroundColor={AppStylesV2.skeleton_secondary}>
      <SkeletonPlaceholder.Item flexDirection="row">
        <SkeletonPlaceholder
          borderRadius={4}
          backgroundColor={AppStylesV2.skeleton_primary}>
          <SkeletonPlaceholder.Item width={85} height={100} borderRadius={14} />
        </SkeletonPlaceholder>
        <SkeletonPlaceholder.Item flex={1} marginLeft={8}>
          <SkeletonPlaceholder
            borderRadius={4}
            backgroundColor={AppStylesV2.skeleton_primary}>
            <SkeletonPlaceholder.Item
              flexDirection="row"
              justifyContent="space-between">
              <SkeletonPlaceholder.Item
                width={92}
                height={11}
                backgroundColor={AppStylesV2.skeleton_primary}
              />
              {withReorderButton && (
                <SkeletonPlaceholder.Item width={45} height={11} />
              )}
            </SkeletonPlaceholder.Item>
            <SkeletonPlaceholder.Item marginTop={6} width={72} height={10} />
          </SkeletonPlaceholder>

          <View
            style={[
              styles.voucherContainer,
              withQuantityButtons && styles.withQuantityButtons,
            ]}>
            <SkeletonPlaceholder
              borderRadius={4}
              backgroundColor={AppStylesV2.skeleton_primary}>
              <SkeletonPlaceholder.Item
                flexDirection="row"
                justifyContent="space-between">
                <SkeletonPlaceholder.Item>
                  <SkeletonPlaceholder.Item width={92} height={11} />
                  <SkeletonPlaceholder.Item
                    width={45}
                    marginTop={4}
                    height={10}
                  />
                </SkeletonPlaceholder.Item>
                {withQuantityButtons ? (
                  renderCartButtonsPlaceholders()
                ) : (
                  <SkeletonPlaceholder.Item width={33} height={31} />
                )}
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder>
          </View>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder.Item>
    </Card>
  );
};

export default DigitalProductLandscapeCardSkelton;
