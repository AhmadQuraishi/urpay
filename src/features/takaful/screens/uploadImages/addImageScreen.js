import React, {useRef, useState, useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import {Camera, useCameraDevice, useCameraPermission, usePhotoOutput} from 'react-native-vision-camera';
import RNFS from 'react-native-fs';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';

import {SetToast} from 'urpay/redux/redux.actions';

import {PageSpace} from 'src/components';
import {InfoCard} from 'src/components/InfoCard';
import Screen from 'src/features/sadad/components/screen';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';

import style from './style';
import BackHandlerPopup from '../../components/backHandlerPopup';
import {onBackPress} from '../../utils';

const AddImageScreen = (props) => {
  const routes = useRoute();
  const {imageParams, afterAdding} = routes.params || {};
  const {name, setUploadedImage, uploadedImage, label} = imageParams || {};
  const cameraRef = useRef();
  const styles = useStyle(style);
  const navigation = useNavigation();

  const dispatch = useDispatch();

  const {t} = useTranslation();

  const device = useCameraDevice('back');
  const {hasPermission, requestPermission} = useCameraPermission();
  const photoOutput = usePhotoOutput({quality: 0.2});

  const [cameraReady, setCameraReady] = useState(false);

  const handlePictureTaken = useCallback(async () => {
    if (!cameraReady) {
      dispatch(SetToast('Camera not ready yet', 'warning'));
      return;
    }
    try {
      const photo = await photoOutput.capturePhoto({}, {});
      const tempPath = await photo.saveToTemporaryFileAsync();
      photo.dispose();

      const base64Data = await RNFS.readFile(tempPath, 'base64');
      await RNFS.unlink(tempPath);

      const updatedImageData = {...uploadedImage, [name]: base64Data};
      await setUploadedImage((prev) => ({...prev, [name]: base64Data}));

      navigation.navigate(PrivateRoutes.TAKAFUL.PREVIEW_IMAGE, {
        ...routes.params,
        uploadedImage: updatedImageData,
        afterAdding: false,
      });
    } catch (e) {
      console.error('handlePictureTaken error:', e);
      dispatch(SetToast('Failed to capture photo', 'warning'));
    }
  }, [cameraReady, photoOutput, uploadedImage, name]);

  const modalRef = useRef();
  const [isCrossClicked, setIsCrossClicked] = useState(false);

  return (
    <Screen
      headerText={label}
      withHeaderRightIcon
      withPadding={false}
      withScroll
      onBackPress={async () => {
        if (!afterAdding) {
          await setUploadedImage((prev) => ({...prev, [name]: null}));
          navigation.goBack();
        } else {
          navigation.navigate(PrivateRoutes.TAKAFUL.PREVIEW_IMAGE, {
            ...routes.params,
          });
        }
      }}
      onCrossPress={() => {
        onBackPress(true, setIsCrossClicked, modalRef);
      }}>
      <BackHandlerPopup modalRef={modalRef} crossPress={isCrossClicked} />
      <View style={styles.mainContainer}>
        <View style={styles.container}>
          <View style={styles.cameraWrapper}>
            {device && (
              <Camera
                ref={cameraRef}
                device={device}
                isActive={true}
                outputs={[photoOutput]}
                style={styles.camera}
                onInitialized={() => setCameraReady(true)}
              />
            )}
          </View>
        </View>

        <InfoCard message={t('Takaful.Car.Hint')} withIcon />
        <PageSpace size={16} />
        <TouchableOpacity
          style={styles.outerPhotoButton}
          onPress={handlePictureTaken}>
          <View style={styles.innerPhotoButton} />
        </TouchableOpacity>
      </View>
    </Screen>
  );
};

export default AddImageScreen;
