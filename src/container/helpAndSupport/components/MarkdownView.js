import React from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import Markdown from 'react-native-markdown-display';
import {useRoute, useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import getTestId from 'urpay/utils/getTestId';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import {AppHeader} from '../../../components/AppHeaderV2';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const MarkdownView = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const route = useRoute();
  const navigation = useNavigation();
  const {content, title} = route.params;

  return (
    <View
      {...getTestId('View.a79d50df-407c-4de0-90da-78bd9a2b24a9')}
      style={styles.container}>
      <AppHeader
        headerText={languageUtil.translate(title, 'Help')}
        headerColor={AppStylesV2.content_inverted}
        bgColor={'transparent'}
        headerTextStyle={{color: AppStylesV2.content_heading}}
        style={{paddingLeft: 0, paddingRight: 0}}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => navigation.goBack(),
        }}
      />
      <PageSpace
        {...getTestId('PageSpace.76bd37e8-1650-45de-a862-ca9ee2afb8c9')}
        size={40}
      />
      <View
        {...getTestId('View.2c42f675-f415-4661-a5fb-23ebb7f8914b')}
        style={{flex: 1, justifyContent: 'space-between'}}>
        <ScrollView>
          <Markdown>{languageUtil.translate(content, 'No Data')}</Markdown>
        </ScrollView>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: '100%',
      padding: AppStylesV2.page_padding,
    },
  });

export default MarkdownView;
