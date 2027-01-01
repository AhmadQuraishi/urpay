//@flow

import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import Card from 'src/components/CardV2';
import {style} from './styles';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const OrderDetailsCardSkelton = () => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  return (
    <Card
      style={styles.mainContainer}
      backgroundColor={AppStylesV2.skeleton_secondary}>
      <SkeletonPlaceholder.Item flexDirection="row">
        <SkeletonPlaceholder
          backgroundColor={AppStylesV2.skeleton_primary}
          
          borderRadius={4}>
          <SkeletonPlaceholder.Item
            
            width={85}
            height={100}
            borderRadius={14}
          />
        </SkeletonPlaceholder>
        <SkeletonPlaceholder.Item
          
          flex={1}
          marginLeft={8}>
          <SkeletonPlaceholder
            backgroundColor={AppStylesV2.skeleton_primary}
            
            borderRadius={4}>
            <SkeletonPlaceholder.Item
              
              flexDirection="row"
              justifyContent="space-between">
              <SkeletonPlaceholder.Item
                
                width={92}
                height={11}
              />
              <SkeletonPlaceholder.Item
                
                width={45}
                height={11}
              />
            </SkeletonPlaceholder.Item>
            <SkeletonPlaceholder.Item
              
              marginTop={6}
              width={72}
              height={10}
            />
          </SkeletonPlaceholder>

          <View
            
            style={styles.voucherContainer}>
            <SkeletonPlaceholder
              backgroundColor={AppStylesV2.skeleton_primary}
              
              borderRadius={4}>
              <SkeletonPlaceholder.Item
                
                flexDirection="row"
                justifyContent="space-between">
                <SkeletonPlaceholder.Item
                  >
                  <SkeletonPlaceholder.Item
                    
                    width={92}
                    height={11}
                  />
                  <SkeletonPlaceholder.Item
                    
                    width={45}
                    marginTop={4}
                    height={10}
                  />
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item
                  
                  width={33}
                  height={31}
                />
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder>
          </View>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder.Item>
    </Card>
  );
};
export default OrderDetailsCardSkelton;
