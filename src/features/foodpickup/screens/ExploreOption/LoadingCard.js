// @flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

export const {width, height} = Dimensions.get('window');

const SkeletonComponent = () => {
  return (
    <View
      {...getTestId('View.1155a17b-2ecd-4e06-b1a8-ffd3f69d9d87')}
      style={styles.container}>
      <SkeletonPlaceholder
        {...getTestId(
          'SkeletonPlaceholder.981ba19b-c851-4963-ba41-075789f36293'
        )}
        borderRadius={4}>
        <SkeletonPlaceholder.Item
          {...getTestId(
            'SkeletonPlaceholder.Item.737579d6-e648-47af-beb5-c470d7e4ec6a'
          )}
          flexDirection="row"
          alignItems="center"
          alignSelf="stretch">
          <SkeletonPlaceholder.Item
            {...getTestId(
              'SkeletonPlaceholder.Item.d0596bdf-2f8e-4468-9c68-3c5711bfa200'
            )}
            width={100}
            height={100}
            borderRadius={16}
          />
          <SkeletonPlaceholder.Item
            {...getTestId(
              'SkeletonPlaceholder.Item.65c9a413-2f18-4bce-ba44-be51f25535c9'
            )}
            marginLeft={20}>
            <SkeletonPlaceholder.Item
              {...getTestId(
                'SkeletonPlaceholder.Item.13206402-988a-430f-8a4d-6439bd674cb3'
              )}
              width={width * 0.45}
              height={20}
            />
            <SkeletonPlaceholder.Item
              {...getTestId(
                'SkeletonPlaceholder.Item.8485dd6d-6387-4fb0-9343-8f037ab0d5bd'
              )}
              marginTop={6}
              width={width * 0.25}
              height={20}
            />
            <SkeletonPlaceholder.Item
              {...getTestId(
                'SkeletonPlaceholder.Item.0b3064d1-1907-4f0a-b7d3-40f66d18e467'
              )}
              marginTop={6}
              width={width * 0.45}
              height={20}
            />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
    </View>
  );
};

export default SkeletonComponent;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9FAFC',
    borderRadius: 16,
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    padding: 8,
    flex: 1,
    width: '80%',
  },
});
