// @flow
import React from 'react';
import type {Node} from 'react';
import {View, StyleSheet} from 'react-native';
import Icon from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  isActive: boolean,
};

export const EmptyGroupList = ({isActive}: Props): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const _styles = useStyle(styles);
  return (
    <View style={_styles.container}>
      <View style={_styles.emptyCircle}>
        <Icon name={'people1'} width={56} height={56} />
      </View>

      <Text
        color={AppStylesV2.content_paragraph}
        size={24}
        weight="regular"
        style={{marginTop: 20}}
        align={'center'}>
        {t(isActive ? 'QattaN.ActiveGroup.Title' : 'QattaN.ClosedGroup.Title')}
      </Text>
      <Text
        color={AppStylesV2.content_paragraph}
        size={14}
        weight="light"
        style={{marginTop: 5}}
        align={'center'}>
        {t(
          isActive
            ? 'QattaN.ActiveGroup.Description'
            : 'QattaN.ClosedGroup.Description',
        )}
      </Text>
    </View>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: '20%',
    },
    emptyCircle: {
      height: 120,
      width: 120,
      borderRadius: 60,
      backgroundColor: AppStylesV2.new_background_color_33,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
