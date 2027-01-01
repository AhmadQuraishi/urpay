import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View, StatusBar, Linking} from 'react-native';
import ButtonV2 from '../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import {AppHeader as AppHeaderV2} from '../../components/AppHeaderV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {getScreenHight} from '../../util/dimensionsUtil';
import {Util} from 'urpay/utils';
import WhatsNewSlider from './components/WhatsNewSlider';
import ContentPlaceholder from './components/ContentPlaceholder';
import {useStyle} from 'src/Theme/useStyle';

const UPDATE_STATUS = Util.Constants.APP_UPDATE_STATUS;

const AppUpdate = ({closeAppUpdate, updateFeatures, appUpdateStatus}) => {
  const {t} = useTranslation();
  const styles = useStyle(style);
  const updateFeaturesSorted = updateFeatures?.sort(
    (a, b) => Number(a.priority) - Number(b.priority)
  );

  const isForceUpdate = appUpdateStatus === UPDATE_STATUS.FORCE;

  const onLater = () => {
    closeAppUpdate();
  };

  const onUpdate = () => {
    if (Util.Functions.IsIOS()) {
      Linking.openURL('https://apps.apple.com/us/app/urpay/id1585778338');
    } else {
      Linking.openURL(
        'https://play.google.com/store/apps/details?id=com.urpay.consumer'
      );
    }
  };

  return (
    <View
      {...getTestId('View.58925a5e-032e-4be9-bfa2-50e1ce92d534')}
      style={styles.container}>
      <AppHeaderV2
        {...getTestId('AppHeaderV2.6ef46a1e-a6c5-483f-af03-0df3799332c7')}
        headerText={t('Update.Force.Header')}
        style={{paddingTop: StatusBar.currentHeight}}
      />
      <PageSpace
        {...getTestId('PageSpace.324618c2-8a69-4479-a88f-7d8068c70477')}
        size={getScreenHight(4)}
      />
      <View
        {...getTestId('View.da493f2c-a629-4965-b172-5a8b81debec9')}
        style={styles.content}>
        {updateFeatures && updateFeatures.length > 0 ? (
          <WhatsNewSlider
            {...getTestId(
              'WhatsNewSlider.e9090c1e-896c-4cb9-9b2d-6f9041746994'
            )}
            data={updateFeaturesSorted}
          />
        ) : (
          <ContentPlaceholder
            {...getTestId(
              'ContentPlaceholder.536e0639-c565-4944-9d72-5bc95cc29950'
            )}
            isForceUpdate={isForceUpdate}
          />
        )}
      </View>
      <View
        {...getTestId('View.5104ab3f-83ba-48e9-9937-f3c75b623a4e')}
        style={styles.buttons}>
        {!isForceUpdate && (
          <ButtonV2
            {...getTestId('ButtonV2.9580ee71-95c0-4ebb-ad89-1a13ca75d499')}
            label={t('Later.Button')}
            action={onLater}
            type={'secondary'}
          />
        )}
        <PageSpace
          {...getTestId('PageSpace.f72f3b21-f055-4943-b6f7-c2026dd74713')}
          size={getScreenHight(1)}
        />
        <ButtonV2
          {...getTestId('ButtonV2.254bbfed-dd59-490b-8df4-c9827c21645f')}
          label={t('UpdateNow.Button')}
          action={onUpdate}
        />
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: AppStylesV2.page_padding,
    },
    content: {
      alignItems: 'center',
    },
    buttons: {
      flex: 1,
      justifyContent: 'flex-end',
      marginBottom: 16,
    },
  });

export default AppUpdate;
