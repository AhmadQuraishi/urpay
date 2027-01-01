//@flow

import getTestId from 'urpay/utils/getTestId';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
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
          {...getTestId(
            'SkeletonPlaceholder.1ca41cb4-e17b-4c93-8ad9-4d28d0205331'
          )}
          borderRadius={4}>
          <SkeletonPlaceholder.Item
            {...getTestId(
              'SkeletonPlaceholder.Item.0dd9c913-6b56-486d-a367-0fe8e30db76c'
            )}
            width={85}
            height={100}
            borderRadius={14}
          />
        </SkeletonPlaceholder>
        <SkeletonPlaceholder.Item
          {...getTestId(
            'SkeletonPlaceholder.Item.541de65e-ef2a-40fe-b564-4e560b906ab8'
          )}
          flex={1}
          marginLeft={8}>
          <SkeletonPlaceholder
            backgroundColor={AppStylesV2.skeleton_primary}
            {...getTestId(
              'SkeletonPlaceholder.74aee3f2-f005-4829-97fe-60938e76ecda'
            )}
            borderRadius={4}>
            <SkeletonPlaceholder.Item
              {...getTestId(
                'SkeletonPlaceholder.Item.50b8468f-fc5b-401b-808d-29ca79790bf9'
              )}
              flexDirection="row"
              justifyContent="space-between">
              <SkeletonPlaceholder.Item
                {...getTestId(
                  'SkeletonPlaceholder.Item.a9b10cf8-fae1-4926-b48d-032a13fdcfc7'
                )}
                width={92}
                height={11}
              />
              <SkeletonPlaceholder.Item
                {...getTestId(
                  'SkeletonPlaceholder.Item.9f991839-23b9-4cd0-ac03-c493422cf9c1'
                )}
                width={45}
                height={11}
              />
            </SkeletonPlaceholder.Item>
            <SkeletonPlaceholder.Item
              {...getTestId(
                'SkeletonPlaceholder.Item.a05078ce-ed8f-4ba7-801a-9441c9a7d374'
              )}
              marginTop={6}
              width={72}
              height={10}
            />
          </SkeletonPlaceholder>

          <View
            {...getTestId('View.2409286e-1eb3-4565-a0ac-b3bea8eb2f23')}
            style={styles.voucherContainer}>
            <SkeletonPlaceholder
              backgroundColor={AppStylesV2.skeleton_primary}
              {...getTestId(
                'SkeletonPlaceholder.a482dec9-2602-4c18-b016-e6c6663addc3'
              )}
              borderRadius={4}>
              <SkeletonPlaceholder.Item
                {...getTestId(
                  'SkeletonPlaceholder.Item.602d1b20-a813-4297-9a8e-4fb895caad14'
                )}
                flexDirection="row"
                justifyContent="space-between">
                <SkeletonPlaceholder.Item
                  {...getTestId(
                    'SkeletonPlaceholder.Item.11a423fc-1ee9-4611-b893-2c44cef77630'
                  )}>
                  <SkeletonPlaceholder.Item
                    {...getTestId(
                      'SkeletonPlaceholder.Item.0b18c0bd-18db-4641-8e66-ae62cf182c84'
                    )}
                    width={92}
                    height={11}
                  />
                  <SkeletonPlaceholder.Item
                    {...getTestId(
                      'SkeletonPlaceholder.Item.c2994086-64b3-415a-9995-a097b7b8300e'
                    )}
                    width={45}
                    marginTop={4}
                    height={10}
                  />
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item
                  {...getTestId(
                    'SkeletonPlaceholder.Item.1716675b-46de-4446-a850-d1c71cc94e77'
                  )}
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
