import getTestId from 'urpay/utils/getTestId';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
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
          {...getTestId(
            'SkeletonPlaceholder.Item.444685d5-af78-4297-83b4-bd2222d0e938'
          )}
          flexDirection="row"
          justifyContent="space-between">
          <SkeletonPlaceholder.Item
            {...getTestId(
              'SkeletonPlaceholder.Item.78310b4a-5fef-4ea2-82d8-2c1640ea73e3'
            )}
            width={131}
            height={11}
          />
          <SkeletonPlaceholder.Item
            {...getTestId(
              'SkeletonPlaceholder.Item.cb53ccfc-098c-4124-9e4d-d82b81b176c3'
            )}
            width={92}
            height={11}
          />
        </SkeletonPlaceholder.Item>

        <SkeletonPlaceholder.Item
          {...getTestId(
            'SkeletonPlaceholder.Item.de457c77-993d-4d34-af30-0255e828d283'
          )}
          marginTop={4}
          width={72}
          height={10}
        />

        <SkeletonPlaceholder.Item
          {...getTestId(
            'SkeletonPlaceholder.Item.cccbad5b-c713-4bc0-825d-26146836891d'
          )}
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center"
          marginTop={16}>
          <SkeletonPlaceholder.Item
            {...getTestId(
              'SkeletonPlaceholder.Item.c3878809-4597-4e1f-bec7-c1fc788b2d95'
            )}
            width={92}
            height={11}
          />
          <SkeletonPlaceholder.Item
            {...getTestId(
              'SkeletonPlaceholder.Item.28984348-498d-4e81-8483-cc83ec960e87'
            )}
            flexDirection="row"
            alignItems="center">
            <SkeletonPlaceholder.Item
              {...getTestId(
                'SkeletonPlaceholder.Item.f303a1a1-f007-4518-918c-2ae99414a68c'
              )}
              width={72}
              height={10}
            />
            <SkeletonPlaceholder.Item
              {...getTestId(
                'SkeletonPlaceholder.Item.d5dffbeb-7f4f-46c1-b143-56227ec75f47'
              )}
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
