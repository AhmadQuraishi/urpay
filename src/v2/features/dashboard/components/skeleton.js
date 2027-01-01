// @flow

import React, { memo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import getTestId from 'urpay/utils/getTestId';
import { useTheme } from 'src/Theme/useTheme';
import View from 'src/v2/components/atoms/view';

const Skeleton = () => {
  const { AppStylesV2 } = useTheme();

  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      {...getTestId('ScrollView.c6f983dc-8ee2-4ab8-aea5-d8841186d180')}
      horizontal
    >
      <View
        {...getTestId('View.d32e32cc-2ac8-496b-8efc-255bfd1872cd')}
        style={styles.topContainer}
      />
      <View style={styles.placeholder} skeleton={true}>
        <View
          {...getTestId('View.f4bb99aa-d3a2-414e-a283-1fbf1d6fd39a')}
          style={styles.placeholderOuter}
        >
          <View
            {...getTestId('View.57003ffb-7cf5-4fb5-9517-7b84073df9f8')}
            style={styles.placeholderInner}
          />
        </View>
      </View>
      <View
        {...getTestId('View.680417c4-93b9-490e-9a82-9dca54ed45ab')}
        style={{ margin: 10 }}
      />
      <View style={styles.placeholder} skeleton={true}>
        <View
          {...getTestId('View.cbed8a44-0ab6-483d-9953-21d7e43fb8c6')}
          style={styles.placeholderOuter}
        >
          <View
            {...getTestId('View.aac3048b-781c-473e-8d19-1512b0a6c2fd')}
            style={styles.placeholderInner}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default memo(Skeleton);

const styles = StyleSheet.create({
  topContainer: { margin: 10 },
  placeholder: { paddingBottom: 30 },
  placeholderOuter: { flexDirection: 'row', alignItems: 'center' },
  placeholderInner: { width: 253, height: 160, borderRadius: 16 },
});
