// @flow

import * as React from 'react';
import {StyleSheet, View} from 'react-native';
import Text from '../../components/TextV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Button from '../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import type {ContentRowProps} from './types';
import getTestId from 'urpay/utils/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export const ContentRow = (props: ContentRowProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  return (
    <View {...getTestId(`View-${props?.index}`)}>
      <View style={styles.itemRow}>
        <View style={styles.content}>
          <Text
            {...getTestId(`Text-${props?.index}`)}
            size="12"
            color={AppStylesV2.content_paragraph}>
            {props.title}
          </Text>
          <PageSpace size={4} />
          {React.isValidElement(props.subTitle) ? (
            props.subTitle
          ) : (
            <Text
              {...getTestId(`subTitle-${props?.index}`)}
              size="16"
              color={AppStylesV2.content_heading}>
              {props.subTitle}
            </Text>
          )}
        </View>
        {props.hideButton ? null : (
          <Button
            index={props?.index}
            label={t('Edit.Button')}
            icon="Edit"
            iconFill={AppStylesV2.primary}
            action={props.buttonAction}
            type="secondary"
            style={{paddingHorizontal: 14}}
            size="small"
          />
        )}
      </View>
      {props.showDivider ? <View style={styles.divider} /> : null}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    content: {flex: 1},
    divider: {
      width: '100%',
      height: 1,
      backgroundColor: AppStylesV2.content_heading,
      opacity: 0.1,
      marginTop: 12,
      marginBottom: 24,
    },
    itemRow: {
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
    },
  });
