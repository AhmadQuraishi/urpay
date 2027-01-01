import {CommonActions, useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2/index';
import PageContainer from 'src/components/PageContainer';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import AppContext, {WALKING_RESULTS} from 'urpay/utils/AppContext';
import {Util} from 'urpay/utils/index';
import WalkingImage from '../../components/WalkingImage';
import CaptureResult from './CaptureResult';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import FastImage from 'react-native-fast-image';

const WalkingResultScreen = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const navigation = useNavigation();
  const walkingData = AppContext.get(WALKING_RESULTS, true);
  const {t} = useTranslation();
  const [pressShare, setPressShare] = useState(false);
  const [shareImage, setShareImage] = useState('');
  const DoneButton = () => {
    AppContext.delete(WALKING_RESULTS, true);
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {name: PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_BOARD},
        ],
      })
    );
  };
  const OverlayImage = () => {
    return (
      <View style={style.containerImage}>
        <FastImage
          resizeMode={'cover'}
          source={require('../../assets/successHappy.png')}
          style={style.overlayImage}
        />
      </View>
    );
  };
  return (
    <>
      {OverlayImage()}
      <PageContainer bgColor={AppStylesV2.background_action}>
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <WalkingImage walkingData={walkingData} />
          <Text
            size="16"
            align="center"
            weight="bold"
            color={AppStylesV2.content_inverted}>
            {t('WRGame.Done.Description')}
          </Text>
        </View>

        <View style={{marginVertical: 8}}>
          <Button
            label={t('Share.Button')}
            type="secondary"
            action={() => {
              setTimeout(() => {
                Util.Functions.ShareImage(
                  t('AccountDetails.PDF.Title'),
                  shareImage,
                  'urpay'
                );
              }, 1000);
            }}

            // disabled={isButtonDisabled}
          />
        </View>
        <View style={{marginBottom: 8}}>
          <Button
            label={t('General.Done')}
            type="primary"
            action={DoneButton}
            style={{marginVertical: 8}}
            // disabled={isButtonDisabled}
          />
        </View>
      </PageContainer>
      {!shareImage && (
        <CaptureResult
          onCaptureImage={(uri) => {
            if (!shareImage) {
              setShareImage(uri);
            }
          }}>
          <WalkingImage walkingData={walkingData} />
        </CaptureResult>
      )}
    </>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    metricsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      marginTop: 24,
      width: '100%',
    },
    containerImage: {
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      height: '10%',
      zIndex: 1,
      width: '100%',
      top: 0,
      right: 0,
    },

    overlayImage: {
      width: '100%',
      height: '90%',
      position: 'absolute',
      top: 0,
      left: 0,
    },
  });

export default WalkingResultScreen;
