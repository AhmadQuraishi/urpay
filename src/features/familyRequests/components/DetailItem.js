// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, StyleSheet} from 'react-native';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import Text from '../../../components/TextV2';
import {PageSpace} from 'urpay/components';
import type {Node} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  label: string,
  value: string,
  pageSpace?: number,
};

const DetailItem = (props: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {label, value, pageSpace} = props;

  return (
    <View>
      <Text
        {...getTestId('Text.2c2629be-88d8-4615-a34f-dbac5a2bede5')}
        size={10}
        weight={'regular'}
        color={AppStylesV2.content_paragraph}>
        {label}
      </Text>
      <PageSpace size={5} />
      <Text
        {...getTestId('Text.2c2629be-88d8-4615-a34f-dbac5a2bede5')}
        size={14}
        weight={'regular'}
        color={AppStylesV2.content_heading}>
        {value}
      </Text>
      {pageSpace !== 0 ? (
        <>
          <PageSpace size={15} />
          <View
            {...getTestId('View.c91a20b1-44f6-4b8c-8a93-8cc43501aa2c')}
            style={styles.separator}
          />
          <PageSpace size={pageSpace} />
        </>
      ) : null}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    separator: {
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 0.8,
      width: widthPercentageToDP(83),
    },
  });

export default DetailItem;
