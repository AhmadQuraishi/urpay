import getTestId from 'urpay/utils/getTestId';
import {ScrollView, StatusBar, StyleSheet, View} from 'react-native';
import React from 'react';
import PageContainer from '../../../components/PageContainer';
import {AppHeader} from '../../../components/AppHeaderV2';
import Text from '../../../components/TextV2';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {useStyle} from 'src/Theme/useStyle';

const DonationContainer = ({title, subTitle, children, marginTop = 20}) => {
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  return (
    <>
      <PageContainer
        {...getTestId('PageContainer.8e68f6dc-3b1e-459f-9947-85b637cc24f8')}
        style={[styles.container, styles.flex1]}>
        <AppHeader
          headerText={t(title)}
          leftIcon={{
            icon: 'ArrowLeft',
            action: () => navigation.goBack(),
          }}
        />
        <View
          {...getTestId('View.ff6ab122-1b73-40a0-be55-779e82cb80f5')}
          style={styles.flex1}>
          {subTitle ? (
            <View
              {...getTestId('View.7fde76de-cf51-41cf-a3d9-bc69fcb263c9')}
              style={styles.sectionTitle}>
              <Text
                {...getTestId('Text.e1963c38-9c48-4180-a3ac-813613e0287b')}
                size={'24'}
                weight="regular">
                {t(subTitle)}
              </Text>
            </View>
          ) : null}
          <ScrollView
            {...getTestId('ScrollView.6aae4c61-34be-4fd6-879a-cb02ae1e6e04')}
            style={{marginTop: marginTop}}>
            {children}
          </ScrollView>
        </View>
      </PageContainer>
    </>
  );
};

export default DonationContainer;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingTop: StatusBar.currentHeight,
    },
    flex1: {
      flex: 1,
    },
    noContent: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconBavkground: {
      width: 120,
      height: 120,
      borderRadius: 60,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.content_paragraph,
      opacity: 0.1,
      position: 'absolute',
      alignSelf: 'center',
      top: -30,
    },
    sectionTitle: {
      paddingStart: 5,
      paddingTop: 15,
    },
    desc: {
      width: 240,
      textAlign: 'center',
    },
    noContentTitle: {
      paddingBottom: 8,
      paddingTop: 54,
    },
  });
