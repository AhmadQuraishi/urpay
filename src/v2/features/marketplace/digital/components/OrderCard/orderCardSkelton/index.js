import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import Card from 'src/components/CardV2';
import {View} from 'react-native';
import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';

const OrderCardSkelton = () => {
  const {AppStylesV2} = useTheme();

  return (
    <Card
      style={styles.mainContainer}
      backgroundColor={AppStylesV2.skeleton_secondary}>
      <SkeletonPlaceholder
        backgroundColor={AppStylesV2.skeleton_primary}
        borderRadius={4}>
        <SkeletonPlaceholder.Item
          
          flexDirection="row"
          justifyContent="space-between">
          <SkeletonPlaceholder.Item
            
            width={131}
            height={11}
          />
          <SkeletonPlaceholder.Item
            
            width={92}
            height={11}
          />
        </SkeletonPlaceholder.Item>

        <SkeletonPlaceholder.Item
          
          marginTop={4}
          width={72}
          height={10}
        />

        <SkeletonPlaceholder.Item
          
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center"
          marginTop={16}>
          <SkeletonPlaceholder.Item
            
            width={92}
            height={11}
          />
          <SkeletonPlaceholder.Item
            
            flexDirection="row"
            alignItems="center">
            <SkeletonPlaceholder.Item
              
              width={72}
              height={10}
            />
            <SkeletonPlaceholder.Item
              
              width={34}
              height={34}
              borderRadius={17}
              marginLeft={6}
            />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
    </Card>
  );
};

export default OrderCardSkelton;
