// @flow
import SkeletonPlaceholder from 'src/v2/features/marketplace/components/skeletonPlaceholder';
import Card from 'src/components/CardV2';
import {View} from 'react-native';
import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';

const DeliveryAddressCardSkelton = () => {
  const {AppStylesV2} = useTheme();

  return (
    <Card
      style={styles.mainContainer}
      backgroundColor={AppStylesV2.skeleton_secondary}>
      <SkeletonPlaceholder
        backgroundColor={AppStylesV2.skeleton_primary}
        borderRadius={4}>
        <SkeletonPlaceholder.Item
          
          flexDirection="column">
          <SkeletonPlaceholder.Item
            width={150}
            height={16}
            marginBottom={8}
          />
          <SkeletonPlaceholder.Item
            width={200}
            height={12}
            marginBottom={4}
          />
          <SkeletonPlaceholder.Item
            width={250}
            height={12}
            marginBottom={16}
          />
          <SkeletonPlaceholder.Item
            flexDirection="row"
            justifyContent="space-between">
            <SkeletonPlaceholder.Item
              width={100}
              height={12}
            />
            <SkeletonPlaceholder.Item
              width={80}
              height={32}
              borderRadius={4}
            />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
    </Card>
  );
};

export default DeliveryAddressCardSkelton;