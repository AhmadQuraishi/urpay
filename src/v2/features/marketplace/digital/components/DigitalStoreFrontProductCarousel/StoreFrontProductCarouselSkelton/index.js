// @flow

import * as React from 'react';
import {View} from 'react-native';
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import style from './styles';
import Images from 'src/components/images';
import I18nManager from 'react-native/Libraries/ReactNative/I18nManager';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const StoreFrontProductCarouselSkelton = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  return (
    <View >
      <View
        
        style={styles.flexRowCenter}>
        <View
          
          style={[styles.container, styles.firstItem]}>
          <SkeletonPlaceholder
            
            borderRadius={4}
            backgroundColor={AppStylesV2.skeleton_primary}
            speed={1000}>
            <SkeletonPlaceholder.Item
              
              width={100}
              height={18}
              borderRadius={8}
              marginBottom={13}
            />
            <SkeletonPlaceholder.Item
              
              width={100}
              height={10}
              borderRadius={4}
              alignSelf="flex-end"
            />
          </SkeletonPlaceholder>
        </View>
        <View >
          <Images
            
            name="DigitalProductPlaceholderCard"
            style={[
              styles.largeImagePlaceholder,
              {
                transform: [
                  {
                    rotateY: I18nManager.isRTL ? '180deg' : '0deg',
                  },
                ],
              },
            ]}
          />
          <View
            
            style={styles.overlappingPlaceholders}>
            <SkeletonPlaceholder
              
              borderRadius={4}
              backgroundColor={AppStylesV2.skeleton_primary}
              speed={1000}>
              <SkeletonPlaceholder.Item
                
                width={82}
                height={18}
                borderRadius={8}
                marginBottom={12}
              />
              <SkeletonPlaceholder.Item
                
                width={48}
                height={10}
                borderRadius={4}
              />
            </SkeletonPlaceholder>
          </View>
        </View>
        <View
          
          style={[styles.container, styles.lastItem]}>
          <SkeletonPlaceholder
            
            borderRadius={4}
            backgroundColor={AppStylesV2.skeleton_primary}
            speed={1000}>
            <SkeletonPlaceholder.Item
              
              width={100}
              height={18}
              borderRadius={8}
              marginBottom={13}
            />
            <SkeletonPlaceholder.Item
              
              width={100}
              height={10}
              borderRadius={4}
            />
          </SkeletonPlaceholder>
        </View>
      </View>
    </View>
  );
};

export default StoreFrontProductCarouselSkelton;
