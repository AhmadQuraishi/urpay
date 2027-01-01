// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation, useRoute} from '@react-navigation/core';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import PageContainer from '../../../components/PageContainer';
import {AppHeader} from '../../../components/AppHeaderV2';
import Text from '../../../components/TextV2';
import {Dimensions, StyleSheet, View} from 'react-native';
import Card from '../../../components/CardV2';
import type {DependentProspectType} from '../../../api/family.types';
import {Util} from 'urpay/utils';
import {Avatar} from '../../../components/Avatar';
import moment from 'moment';
import _ from 'lodash';
import {useSelector} from 'react-redux';
import {dependentProspectMapping} from '../ViewFamilyWallet/mapping';
import {getFamilyDependentProspects} from 'urpay/redux/redux.selectors';
import {getKidName} from '../utils';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Item = {
  item: DependentProspectType,
};

export const FamilyWalletDetails = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const familyDependentProspects = useSelector(getFamilyDependentProspects);

  const {prospectId} = (route.params: {prospectId: string});

  const item = _.find(familyDependentProspects, ['prospectId', prospectId]);

  const leftIcon = React.useMemo(
    () => ({icon: 'ArrowLeft', action: navigation.goBack, size: 16}),
    []
  );

  const fullName = {
    ar: item.verificationDetails.consumerNameAr.fullName,
    en: item.verificationDetails.consumerNameEn.fullName,
  };

  const kidFullName = getKidName(item?.verificationDetails, {
    ar: 'consumerNameAr',
    en: 'consumerNameEn',
  });

  return (
    <PageContainer
      {...getTestId('PageContainer.073f4a17-d9cf-4253-84a1-3ceae885f84c')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={false}
      style={styles.container}>
      <AppHeader
        leftIcon={leftIcon}
        headerText={t('FWProspect.Profile.Header')}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />

      <View
        {...getTestId('View.879f7556-0453-4851-a6b4-1abbd79b45bf')}
        style={styles.subContainer}>
        <View
          {...getTestId('View.f630abe3-e78d-4886-902d-b6ae2e1f7111')}
          style={styles.center}>
          <Avatar
            type="text"
            name={languageUtil.translate(fullName)}
            size={56}
            bgColor={Util.Functions.GetNameLightBgColor(kidFullName)}
            color={AppStylesV2.content_inverted}
            disabled
          />
          <Text
            {...getTestId('Text.e9a42010-10ef-4286-bd10-efe2700de911')}
            weight="regular"
            size="16"
            numberOfLines={2}
            style={styles.name}>
            {languageUtil.translate(fullName)}
          </Text>

          <View
            {...getTestId('View.f2b08305-6d2a-4c4a-98ab-33648416178f')}
            style={[
              styles.statusContainer,
              {
                backgroundColor:
                  dependentProspectMapping[item.status].color.background,
              },
            ]}>
            <Text
              {...getTestId('Text.55a81f6d-e448-4783-ba04-fd21d8be8a8b')}
              size="14"
              color={dependentProspectMapping[item.status].color.textColor}>
              {t(dependentProspectMapping[item.status].label)}
            </Text>
          </View>

          <Card style={styles.card} isDisabled={false}>
            <View style={styles.itemContainer}>
              <Text
                {...getTestId('Text.1c555256-1500-4800-ae57-80d36741345c')}
                size="12"
                color={AppStylesV2.content_paragraph}>
                {t('FWProspect.Profile.Label1')}
              </Text>
              <Text
                {...getTestId('Text.0ab7282b-d734-43b4-bc03-a0e915e13db9')}
                size="16">
                {moment(item.creationDateAndTime, 'YYYY-MM-DD HH:mm:ss')
                  .locale('en')
                  .format('DD.MM.YYYY hh:mmA')}
              </Text>
              <View
                {...getTestId('View.91329b20-c37b-4391-bf6e-258156c93b8c')}
                style={styles.line}
              />
            </View>

            <View
              {...getTestId('View.a55ac87b-6afc-48f8-8d68-e63388596894')}
              style={styles.itemContainer}>
              <Text
                {...getTestId('Text.f52340dd-0a2d-4f95-a6e5-f5db13f137de')}
                size="12"
                color={AppStylesV2.content_paragraph}>
                {t('FWProspect.Profile.Label3')}
              </Text>
              <Text
                {...getTestId('Text.e23e1afa-9e76-4115-b596-df69bb8e95de')}
                size="16">
                {item.mobileNumber}
              </Text>
              <View
                {...getTestId('View.99655b83-e06c-4a3b-9ae0-2498a264292c')}
                style={styles.line}
              />
            </View>

            <View
              {...getTestId('View.e4713c5a-ec4a-42b0-be41-a4ee09dcb27e')}
              style={styles.itemContainer}>
              <Text
                {...getTestId('Text.3c2f5252-f6c6-4f3d-a244-bd3a0705371a')}
                size="12"
                color={AppStylesV2.content_paragraph}>
                {t('FWProspect.Profile.Label4')}
              </Text>
              <Text
                {...getTestId('Text.39550140-b535-4ea9-829a-5e5d2b527c83')}
                size="16">
                {t(dependentProspectMapping[item.status].description)}
              </Text>
              <View
                {...getTestId('View.7085c90a-14a3-4b39-b472-158ea550c402')}
                style={styles.line}
              />
            </View>
          </Card>
        </View>
      </View>
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    name: {marginTop: 16},
    card: {
      width: '95%',
      marginTop: 24,
      padding: 15,
      paddingTop: 0,
      backgroundColor: AppStylesV2.background_light,
    },
    itemContainer: {marginTop: 20},
    line: {
      borderBottomWidth: 1,
      marginTop: 10,
      backgroundColor: AppStylesV2.content_heading,
      opacity: 0.1,
    },
    center: {alignItems: 'center'},
    subContainer: {marginTop: 32},
    profilePictureContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 60,
      height: 60,
      borderRadius: 60,
    },
    statusContainer: {
      marginTop: 10,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 8,
      borderRadius: 14,
    },
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
