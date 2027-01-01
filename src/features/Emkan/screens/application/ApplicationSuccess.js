//@flow
import type {EmkanContext} from '../../types';
import type {Node} from 'react';

import {Loader} from '../../../../components/Loader/Loader.tsx';
import {MultiStepFlowContextV2} from '../../../../components/MultiStepFlowV2/multiStepFlowV2';
import PageContainer from '../../../../components/PageContainer';
import {SuccessScreenV2} from '../../../../components/SuccessScreen';
import Text from '../../../../components/TextV2/TextV2';
import {PrivateRoutes} from '../../../../routes/RoutesList';
import {useApplication} from '../../hooks/useApplication';
import {useGetApplications} from '../../hooks/useGetApplications';
import {StackActions, useNavigation, useRoute} from '@react-navigation/core';

import React from 'react';
import {Fragment, useCallback, useContext} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const ApplicationSuccess = (): Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {params} = useRoute();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {applicationId} = params || {};

  const {requestId} = useContext<EmkanContext>(MultiStepFlowContextV2);

  const {loading, getApplications} = useGetApplications();

  const onButtonPress = useCallback(async () => {
    const emkanApplications = await getApplications();
    if (!emkanApplications) {
      return;
    }
    if (
      emkanApplications.applications &&
      emkanApplications.applications.length > 0
    ) {
      navigation.navigate(PrivateRoutes.EMKAN.EMKAN_DASHBOARD, {
        applications: emkanApplications.applications,
        canSubmitNewApplication: emkanApplications.canSubmitNewApplication,
      });
    } else {
      navigation.goBack();
    }
  }, [navigation]);

  return (
    <PageContainer
      bgColor={AppStylesV2.background_accent}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <SuccessScreenV2
        animation="SuccessAnimation"
        title={t('SuccessMsg.Title')}
        subTitle={t('SuccessScreen.Emkan')}
        btn={{label: t('General.Done'), action: onButtonPress}}>
        <View style={{gap: 20}}>
          <Text
            size="42"
            weight="bold"
            align="center"
            color={AppStylesV2.content_warning}>
            {applicationId || requestId}
          </Text>
          <Text size="14" align="center" color={AppStylesV2.light}>
            {t('Emkan.SuccessMsg.Description')}
          </Text>
          <Text size="12" align="center" color={AppStylesV2.content_warning}>
            {t('Emkan.SuccessMsg.Hint')}
          </Text>
        </View>
      </SuccessScreenV2>
      <Loader visible={loading} />
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: heightPercentageToDP(100),
      paddingTop: heightPercentageToDP(8),
    },
  });
