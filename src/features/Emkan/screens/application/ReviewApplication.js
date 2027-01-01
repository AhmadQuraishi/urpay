//@flow

import type {Node} from 'react';

import * as React from 'react';
import {Fragment, useCallback, useContext} from 'react';
import {useTranslation} from 'react-i18next';
import type {ListRenderItemInfo} from 'react-native';
import {I18nManager, StyleSheet} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import ExpandingCardWitDetails from '../../../../components/expandingCardWithDetails';
import LabelValue from '../../../../components/LabelValueV2';
import {ListView} from '../../../../components/ListView';
import {MultiStepFlowContextV2} from '../../../../components/MultiStepFlowV2/multiStepFlowV2';
import Text from '../../../../components/TextV2/TextV2';
import type {EmkanContext} from '../../types';
import Button from 'src/components/ButtonV2/index.js';
import {PageDivider} from '../../../../components/PageDivider';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export const ReviewApplication = (): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {bottom} = useSafeAreaInsets();

  const {reviewData, isSGV, setActiveStep} = useContext<EmkanContext>(
    MultiStepFlowContextV2
  );
  const renderItem = useCallback(
    ({item, index}: ListRenderItemInfo<typeof reviewData>) => {
      return (
        <ExpandingCardWitDetails
          style={styles.itemContainer}
          withDivider={false}
          title={t(
            `Emkan.Review.Label${isSGV && index > 0 ? index + 2 : index + 1}`
          )}>
          <LabelValue data={item} />
          <Button
            size="small"
            iconSize={18}
            label={t('general.edit')}
            fontStyle={{fontSize: 14}}
            containerStyle={{
              paddingHorizontal: AppStylesV2.page_padding,
              paddingVertical: 10,
              backgroundColor: AppStylesV2.light,
              flexGrow: 0,
              borderRadius: AppStylesV2.page_padding,
              alignSelf: 'center',
              ...AppStylesV2.shadow(),
            }}
            icon="Edit"
            type="transparent"
            iconFill={AppStylesV2.content_accent}
            textColor={AppStylesV2.content_accent}
            action={() => setActiveStep(index)}
          />
        </ExpandingCardWitDetails>
      );
    },
    [t, isSGV]
  );

  const ListHeader = useCallback(() => {
    return (
      <Text
        style={styles.listHeaderText}
        size="24"
        weight="bold"
        align="center">
        {t('Emkan.Review.Title')}
      </Text>
    );
  }, [t]);

  return (
    <ListView
      data={reviewData}
      renderHeader={ListHeader}
      isSectionList={false}
      renderComponent={renderItem}
      listStyle={styles.listStyle}
      isNoLineSeperater
      listContainerStyle={{
        paddingHorizontal: 0,
        paddingBottom: bottom + AppStylesV2.page_padding,
      }}
      onRefresh={() => null}
    />
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    listStyle: {backgroundColor: 'transparent'},
    listHeaderText: {marginBottom: 20},
    itemContainer: {
      marginTop: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_default,
      borderWidth: 1,
      borderColor: AppStylesV2.border_light_accent,
      ...AppStylesV2.shadow(),
    },
    inputTextFieldStyle: {
      marginLeft: I18nManager.isRTL ? 4 : 0,
      marginRight: I18nManager.isRTL ? 0 : 4,
      marginTop: 16,
    },
    container: {
      paddingTop: AppStylesV2.page_padding,
    },
  });
