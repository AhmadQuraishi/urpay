// @flow
import type {Node} from 'react';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';

type props = {
  title: string,
  action?: () => void | Promise<void>,
};

export const TitleSectionWithHistoryAction = ({title, action}: props): Node => {
  const {t} = useTranslation();
  return (
    <View style={styles.container}>
      <Text weight="regular" size="24">
        {title}
      </Text>

      {!!action && (
        <Button
          icon="historyClockv2"
          label={t('History.Button')}
          action={action}
          type="secondary"
          size="small"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: AppStylesV2.page_padding,
    marginTop: AppStylesV2.page_padding,
    marginBottom: 5,
  },
});
