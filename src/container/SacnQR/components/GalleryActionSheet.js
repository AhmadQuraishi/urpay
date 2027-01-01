import getTestId from 'urpay/utils/getTestId';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';

import DocumentPicker from 'react-native-document-picker';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2/TextV2';
import RNQRGenerator from 'rn-qr-generator';
import { SetToast } from 'urpay/redux/redux.actions';
import { useDispatch } from 'react-redux';
import {useTranslation} from 'react-i18next';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import { launchImageLibrary } from 'react-native-image-picker';

type Props = {
  closeActionSheet: () => any,
  onGetImageData: (data: any) => data,
  modalRef: any,
};

const GalleryActionSheet = (props: Props) => {

  const { AppStylesV2 } = useTheme()
  const styles = useStyle(style)
  const {modalRef, onGetImageData} = props;
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const closeActionSheet = () => {
    modalRef.current.close();
  };

  const chooseImage = async () => {
 launchImageLibrary(
  {
    mediaType: 'photo',
    selectionLimit: 1,     // Only one image at a time
    includeBase64: false,  // Avoid unnecessary memory usage
  },
  (result) => {
    if (result.didCancel || !result.assets?.length) return;

    const image = result.assets[0];

    // Check file size (10MB = 1e7)
    if (image.fileSize && image.fileSize > 1e7) {
      modalRef.current.close();
      return;
    }

    const imageUri = image.uri ?? '';
    detectQRCodeFromFile(imageUri);
  }
);
  };

  const detectQRCodeFromFile = (fileUri) => {
    RNQRGenerator.detect({uri: fileUri})
    .then((res) => {
      if (res?.values?.length === 0) {
        dispatch(SetToast(t('QRFlow.Code.ErrorMsg'), 'danger'));
          return;
      } else {
        onGetImageData(res?.values[0]);
      }
    })
    .catch(() => {
      dispatch(SetToast(t('QRFlow.Code.ErrorMsg'), 'danger'));
    }).finally(() => {
      modalRef.current.close();
    });
  };

  const handleDocumentSelection = async () => {
    await DocumentPicker.pickSingle({
      type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
    })
      .then(async (file) => {
        if (file?.size > 1e7) {
          modalRef.current.close();
        } else {
          detectQRCodeFromFile(file?.uri);
        }
      })
      .finally(() => {
        modalRef.current.close();
      });
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.bc93eaa4-b690-4205-8921-2464d45c3bd4')}
      ref={modalRef}
      maxHeight={250}
      withPaddingBottom={false}
      backgroundColor={'transparent'}
      style={styles.modalContainer}>
      <View
        {...getTestId('View.4d26d7a9-e3e1-45e8-a8e9-0fae0ca1b0af')}
        style={styles.container}
      >
        <View
          {...getTestId('View.0cc7aa44-1000-4be8-a717-74d7f038599b')}
          style={styles.actionContainer}
        >
          <TouchableOpacity
            {...getTestId('TouchableOpacity.6c044586-f1a2-45e9-a01c-4d889a1d5ef9')}
            style={[
              styles.libraryActionButton,
              {
                borderBottomWidth: 0.5,
                borderColor: AppStylesV2.new_background_color_27,
              },
            ]}
            activeOpacity={0.8}
            onPress={chooseImage}
          >
            <Text
              {...getTestId('Text.28fecf89-82f5-4a89-99d1-bce26282f372')}
              align={'center'}
              style={styles.libraryButtonText}
            >{t('PhotoLibrary.Button')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            {...getTestId('TouchableOpacity.08767e70-9647-46b5-9b17-ded3af29c070')}
            style={styles.libraryActionButton}
            activeOpacity={0.7}
            onPress={handleDocumentSelection}>
            <Text
              {...getTestId('Text.d29b8470-35ac-43d8-9779-9b0f97ae9dda')}
              align={'center'}
              style={styles.libraryButtonText}
            >{t('ChooseFromFiles.Button')}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          {...getTestId('TouchableOpacity.2ecd9ae1-3df0-41b0-ade5-2ae71cd0bb14')}
          style={styles.cancelButton}
          onPress={closeActionSheet}
          activeOpacity={0.8}>
          <Text
            {...getTestId('Text.6132bf97-3189-4bea-a6b6-463f70ee5ebd')}
            align={'center'}
            style={styles.cancelButtonText}
          >{t('Cancel.Button')}</Text>
        </TouchableOpacity>
      </View>
    </SliderModalV2>
  );
};

export default GalleryActionSheet;

const style = AppStylesV2 => StyleSheet.create({
  modalContainer: {
    backgroundColor: 'transparent',
    justifyContent: 'space-between',
    paddingHorizontal: 16.5,
  },
  container: {
    flex: 1,
    alignSelf: 'stretch',
  },
  actionContainer: {
    alignSelf: 'stretch',
    backgroundColor: AppStylesV2.background_default,
    borderRadius: 14,
  },
  libraryActionButton: {
    height: 56,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
  },
  libraryButtonText: {
    fontSize: 17,
    fontWeight: '400',
    lineHeight: 22,
    letterSpacing: -0.4,
    color: AppStylesV2.content_action,
  },
  cancelButton: {
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 14,
    backgroundColor: AppStylesV2.background_default,
    marginTop: 8,
  },
  cancelButtonText: {
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 22,
    letterSpacing: -0.4,
    color: AppStylesV2.content_negative,
  },
});
