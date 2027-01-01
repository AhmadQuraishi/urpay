//@flow

import type {Node} from 'react';

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import Button from '../../../../components/ButtonV2';
import IconsV2 from '../../../../components/IconsV2';
import {PageSpace} from '../../../../components';
import Text from '../../../../components/TextV2/TextV2';
import moment from 'moment';
import {formattedDate} from '../../utils';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  icon: string,
  description: string,
  buttonLabel: string,
  buttonAction?: () => void | Promise<void>,
  filename: string,
  onPressEdit?: () => void,
};

export const UploadFileItem = ({
  icon,
  description,
  buttonLabel,
  buttonAction,
  filename,
  onPressEdit,
}: Props): Node => {
  const {t} = useTranslation();
  const styles = useStyle(style);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.iconContainer}>
          <IconsV2 name={icon} width={28} height={28} />
        </View>

        <Text size="18" weight="regular">
          {description}
        </Text>
      </View>

      <PageSpace size={14} />

      {filename ? (
        <View style={styles.editContainer}>
          <View style={styles.filename}>
            <Text size="14" weight="bold">
              {filename}
            </Text>
            <Text>{`${t('Emkan.RequiredFiles.Hint4')} ${formattedDate}`}</Text>
          </View>
          <Button
            icon="Edit"
            action={onPressEdit}
            cornerRadius={8}
            fontStyle={styles.editButtonFontStyle}
            iconSize={16}
            size="small"
            style={styles.editButton}
            label={t('Edit.Button')}
            type="secondary"
          />
        </View>
      ) : (
        <Button action={buttonAction} label={buttonLabel} type="secondary" />
      )}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    contentContainer: {gap: 2},
    editButtonFontStyle: {fontSize: 14},
    editButton: {paddingHorizontal: AppStylesV2.page_padding},
    filename: {gap: 4, flex: 1},
    editContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    iconContainer: {
      width: 56,
      height: 56,
      borderRadius: 56,
      backgroundColor: AppStylesV2.content_accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    row: {flexDirection: 'row', alignItems: 'center', gap: 10},
    container: {
      padding: AppStylesV2.page_padding,
      borderRadius: 16,
      backgroundColor: AppStylesV2.light,
    },
  });
