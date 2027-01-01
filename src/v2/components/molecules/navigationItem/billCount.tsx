import * as React from 'react';
import {memo} from 'react';
import {View, StyleSheet} from 'react-native';

import {useMMKVNumber} from 'react-native-mmkv';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {mmkvStorage} from 'src/hooks';
import Text from 'src/v2/components/atoms/text';

const BillCount = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const [count = 0] = useMMKVNumber('sadadDueBillsCount', mmkvStorage);
  const [tfcount = 0] = useMMKVNumber('TFBillsCount', mmkvStorage);

  const billsCount = count + tfcount;
  const isItemEntitled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.PAYMENT_CONTAINER
  ).entitled;

  if (billsCount <= 0 || !isItemEntitled) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text
        label={String(billsCount)}
        weight={'regular'}
        textSize={'XXS'}
        align={'center'}
        color={AppStylesV2.content_inverted}
      />
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      width: 20,
      height: 20,
      borderRadius: 20 / 2,
      backgroundColor: AppStylesV2.button_primary,
      position: 'absolute',
      top: -5,
      right: -5,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: AppStylesV2.border_default,
    },
  });

export default memo(BillCount);
