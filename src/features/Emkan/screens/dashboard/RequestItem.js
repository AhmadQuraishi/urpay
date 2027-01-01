//@flow
import type {LookupReturnType} from '../../types';
import type {Node} from 'react';

import Button from '../../../../components/ButtonV2';
import {PageSpace} from '../../../../components';
import Text from '../../../../components/TextV2/TextV2';
import {translateStatus} from '../../utils';

import capitalize from 'lodash/capitalize';
import moment from 'moment';
import React, {Fragment, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  item: Record<string, string>,
  index: number,
  lookups: null | LookupReturnType['ApplicationStatus'],
  onPressItem?: () => Promise<void>,
  onPressCancel?: (item: Record<string, string>) => Promise<void> | void,
  onPressComplete?: (item: Record<string, string>) => Promise<void> | void,
};

export const RequestItem = ({
  item,
  index,
  lookups,
  onPressCancel,
  onPressComplete,
  onPressItem,
}: Props): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();

  const isIncomplete = useMemo(
    () => ['INC', 'SDC'].includes(item?.applicationStatus),
    [item?.applicationStatus]
  );

  const isApproved = useMemo(
    () => ['APC', 'COM'].includes(item?.applicationStatus),
    [item?.applicationStatus]
  );

  const styles = useStyle(style);

  return (
    <TouchableOpacity
      onPress={onPressItem}
      disabled={!isApproved}
      style={[
        styles.container,
        {paddingVertical: AppStylesV2.page_padding * (isIncomplete ? 1 : 2)},
      ]}>
      <View style={styles.spaceRow}>
        <View style={styles.contentContainer}>
          <Text size="16" weight="bold">
            {t('Emkan.requestId') + item?.applicationId}
          </Text>
          <Text size="12">
            {moment(item?.applicationCreationDate).format('DD.MM.YYYY')}
          </Text>
        </View>

        <Text size="14" color={translateStatus(item?.applicationStatus).color}>
          {capitalize(lookups?.[item?.applicationStatus])}
        </Text>
      </View>
      {isIncomplete ? (
        <Fragment>
          <PageSpace size={AppStylesV2.page_padding} />
          <View style={styles.buttonContainer}>
            <Button
              size="medium"
              label={t('Cancel.Button')}
              type="secondary"
              action={() => onPressCancel?.(item)}
              containerStyle={styles.buttonStyle}
            />
            <Button
              size="medium"
              label={t('Complete.Button')}
              action={() => onPressComplete?.(item)}
              containerStyle={styles.buttonStyle}
            />
          </View>
        </Fragment>
      ) : null}
    </TouchableOpacity>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    contentContainer: {gap: 6},
    buttonStyle: {flex: 1, width: '100%'},
    buttonContainer: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      flex: 1,
      gap: 20,
    },
    spaceRow: {justifyContent: 'space-between', flexDirection: 'row'},
    container: {
      paddingHorizontal: AppStylesV2.page_padding,
      margin: AppStylesV2.page_padding * 0.5,
      borderRadius: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.light,
    },
    listStyle: {backgroundColor: 'transparent'},
  });
