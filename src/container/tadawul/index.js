import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';

import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeaderV2';
import ButtonV2 from '../../components/ButtonV2';
import Icon from '../../components/IconsV2';
import Text from '../../components/TextV2';
import {PrivateRoutes} from '../../routes/RoutesList';

import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const TadawulPortfolios = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const navigation = useNavigation();
  const {portfoliosList: data = [], customerCode} = useRoute().params;
  const {t} = useTranslation();
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const onPortfoliosPress = (portfolio) => {
    navigation.navigate(PrivateRoutes.TADAWUL.DETAILS, {
      portfolioNumber: portfolio,
      customerCode,
    });
  };

  const renderNoContent = () => {
    return (
      <View
        {...getTestId('View.49b43f09-b715-4f1e-b9f5-d99f7e4f2a3b')}
        style={styles.flex1}>
        <View
          {...getTestId('View.6f85af69-b056-40cf-90e9-3d3f67f00aa1')}
          style={styles.noContent}>
          <View {...getTestId('View.04653645-3355-481b-a8bf-52cc82415d1e')}>
            <Icon
              {...getTestId('Icon.a945485f-7059-4234-8bb4-854a3c7302cf')}
              name={'Tadawul'}
              width={60}
              height={60}
              fill={AppStylesV2.content_paragraph}
            />
            <View
              {...getTestId('View.69af73e1-6748-4cbd-8e9b-f175960a9b52')}
              style={styles.iconBavkground}
            />
          </View>
          <Text
            {...getTestId('Text.3f5cf79b-a630-4e54-82bd-2abfe85b4752')}
            size="24"
            color="gray"
            style={styles.noContentTitle}>
            {t('Tadawul.Profiles.Title')}
          </Text>
          <Text
            {...getTestId('Text.6269d75b-3998-47fb-9ebb-6df6d0ef2e05')}
            style={styles.desc}
            color="gray"
            weight="light"
            size="14">
            {t('Tadawul.Profiles.Description')}
          </Text>
        </View>
        <View {...getTestId('View.3ebd9ffc-5447-4a78-8e44-7b30f2b0d682')}>
          <ButtonV2
            {...getTestId('ButtonV2.2df775f5-f9d9-4a5b-aba6-8dd30a78b951')}
            label={t('Tadawul.Profiles.Button')}
            size={'large'}
            action={() => Linking?.openURL('https://onelink.to/t9afu8')}
            type={'primary'}
          />
        </View>
      </View>
    );
  };

  const renderPortfolios = () => {
    return (
      <ScrollView
        {...getTestId('ScrollView.c2fdbd5b-d460-4fb4-acb1-0aeece5babd5')}
        style={styles.contentContainer}>
        {data.map(({portfolioNumber}) => {
          return (
            <View
              {...getTestId('View.b9091bfc-8e03-4668-ab12-683b3b849b45')}
              key={portfolioNumber}
              style={styles.cardContainer}>
              <View {...getTestId('View.239c271e-3e10-41f9-9c97-a3eeedfcf6d8')}>
                <TouchableOpacity
                  {...getTestId(
                    'TouchableOpacity.027d22a6-e101-4679-9ba1-d1572f52e7e0'
                  )}
                  onPress={() => onPortfoliosPress(portfolioNumber)}
                  style={styles.iconContainer}>
                  <Icon
                    {...getTestId('Icon.4762b302-3483-47a6-b195-0a218fe1a82b')}
                    name={'Tadawul'}
                    width={22}
                    height={22}
                    fill={AppStylesV2.content_inverted}
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.60604927-5f33-4c9c-a336-80deeeb105a1'
                )}
                onPress={() => onPortfoliosPress(portfolioNumber)}>
                <Text
                  {...getTestId('Text.0124690e-d9b1-4436-9a70-a3d8b4f660b6')}
                  size="16">
                  {portfolioNumber}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.9106bb43-4a7e-4b4f-b6b2-67183388bcef')}
      style={[styles.container, styles.flex1]}>
      <AppHeader
        headerText={t('Tadawul.Profiles.Header')}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => navigation.goBack(),
        }}
        bgColor={AppStylesV2.background_default}
      />
      <View
        {...getTestId('View.8f76ebf0-b2cf-4b75-9239-137686a90097')}
        style={styles.flex1}>
        <View
          {...getTestId('View.9f1f85d4-f9ac-448e-81ea-c5ed8ef37c63')}
          style={styles.sectionTitle}>
          <Text
            {...getTestId('Text.2501e606-1f01-4f56-b3fa-7fda41861251')}
            size={'24'}
            weight="regular">
            {t('Tadawul.Profiles.Section')}
          </Text>
        </View>
        {data.length === 0 ? renderNoContent() : renderPortfolios()}
      </View>
    </PageContainer>
  );
};

export default TadawulPortfolios;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
      paddingTop: StatusBar.currentHeight,
    },
    contentContainer: {
      paddingHorizontal: 16,
      marginTop: 20,
    },
    iconContainer: {
      backgroundColor: AppStylesV2.new_color_10,
      padding: 12,
      // width: 42,
      // height: 42,
      borderRadius: 100,
      alignItems: 'center',
      justifyContent: 'center',
      marginEnd: 8,
    },
    cardContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      backgroundColor: AppStylesV2.background_light,
      marginVertical: 4,
      borderRadius: 16,
      shadowcolor: AppStylesV2.content_heading,
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.18,
      shadowRadius: 1.0,
      elevation: 1,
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
      paddingStart: 16,
      paddingTop: 24,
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
