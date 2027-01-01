// @flow

import {View} from 'react-native';
import * as React from 'react';
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import style from './styles';
import {PageDivider} from 'src/components/PageDivider';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const DigitalProductDetailsCardSkeleton = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  return (
    <View
      
      style={styles.container}>
      <SkeletonPlaceholder
        
        borderRadius={8}
        backgroundColor={AppStylesV2.skeleton_primary}
        speed={1000}>
        <SkeletonPlaceholder.Item
          
          width={200}
          height={20}
          marginBottom={16}
        />
        <SkeletonPlaceholder.Item
          
          width={108}
          height={16}
          marginBottom={34}
        />
      </SkeletonPlaceholder>

      <View
        
        style={styles.flexRow}>
        <SkeletonPlaceholder
          
          borderRadius={8}
          backgroundColor={AppStylesV2.skeleton_primary}
          speed={1000}>
          <SkeletonPlaceholder.Item
            
            width={108}
            height={16}
          />
        </SkeletonPlaceholder>

        <SkeletonPlaceholder
          
          borderRadius={8}
          backgroundColor={AppStylesV2.skeleton_primary}
          speed={1000}>
          <View
            
            style={styles.quantityButtons}>
            <SkeletonPlaceholder.Item
              
              width={34}
              height={34}
              borderRadius={100}
            />
          </View>
        </SkeletonPlaceholder>
      </View>
      <PageDivider
        
        borderColor={AppStylesV2.content_heading}
        style={styles.divider}
      />
      <SkeletonPlaceholder
        
        borderRadius={8}
        backgroundColor={AppStylesV2.skeleton_primary}
        speed={1000}>
        <SkeletonPlaceholder.Item
          
          width={108}
          height={16}
          marginBottom={12}
        />
        <SkeletonPlaceholder.Item
          
          width={320}
          height={20}
          marginBottom={12}
        />
        <SkeletonPlaceholder.Item
          
          width={300}
          height={16}
          marginBottom={12}
        />
        <SkeletonPlaceholder.Item
          
          width={234}
          height={16}
          marginBottom={12}
        />
      </SkeletonPlaceholder>
    </View>
  );
};

export default DigitalProductDetailsCardSkeleton;
