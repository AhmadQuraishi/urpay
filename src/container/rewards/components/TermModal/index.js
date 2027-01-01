// @flow
import * as React from 'react';
import {useCallback} from 'react';
import {View, Image, Modal} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';

import {AppHeader} from '../../../../components/AppHeaderV2';
import Text from '../../../../components/Text';
import {style} from './style';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  visible: boolean,
  onVisibilityChange: (value: boolean) => void,
};

export const TermsModal = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  const hideModal = () => props.onVisibilityChange(false);

  return (
    <Modal visible={props.visible} transparent animationType="slide">
      <View style={styles.container}>
        <AppHeader
          isTransparent
          statusBarStyle="dark-content"
          headerText={t('Referral.Terms.Header')}
          headerTextStyle={{color: AppStylesV2.content_heading}}
          leftIcon={{
            icon: 'Cancel',
            action: hideModal,
          }}
        />
        <View style={styles.contentView}>
          <Text size={7} color={AppStylesV2.content_heading} weight={'regular'}>
            {t('Referral.Terms.Title')}
          </Text>
          <Text
            size={5}
            color={AppStylesV2.content_paragraph}
            weight={'regular'}
            style={styles.labelText}>
            {t('Referral.Terms.Labels')}
          </Text>
        </View>
      </View>
    </Modal>
  );
};
