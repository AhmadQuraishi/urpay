import React from 'react';
import DocumentPicker from 'react-native-document-picker';
import {launchImageLibrary} from 'react-native-image-picker';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import RNQRGenerator from 'rn-qr-generator';
import {SetToast} from 'urpay/redux/redux.actions';
import {useStyle} from 'src/Theme/useStyle';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Button from 'src/v2/components/atoms/button';
import styles from './styles';
import Sheet from 'src/v2/components/templates/sheets/sheet';

interface GalleryActionSheetProps {
  modalRef: React.RefObject<BottomSheetRef>;
  onGetImageData: (data: string) => void;
}

const GalleryActionSheet: React.FC<GalleryActionSheetProps> = ({
  modalRef,
  onGetImageData,
}) => {
  const viewStyle = useStyle(styles);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const closeActionSheet = () => {
    modalRef.current?.close();
  };

  const chooseImage = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        selectionLimit: 1,
        includeBase64: false,
      },
      (result) => {
        if (result.didCancel || !result.assets?.length) {
          return;
        }

        const image = result.assets[0];

        if (image.fileSize && image.fileSize > 1e7) {
          modalRef.current?.close();
          dispatch(SetToast('QRFlow.ImageSizeExceeded.ErrorMsg', 'danger'));
          return;
        }

        if (image.uri) {
          detectQRCodeFromFile(image.uri);
        }
      }
    );
  };

  const detectQRCodeFromFile = (fileUri: string) => {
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
      })
      .finally(() => {
        modalRef.current?.close();
      });
  };

  const handleDocumentSelection = async () => {
    try {
      const file = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
      });

      if (file?.size != null && file.size > 1e7) {
        modalRef.current?.close();
        dispatch(SetToast('QRFlow.ImageSizeExceeded.ErrorMsg', 'danger'));
        return;
      }

      detectQRCodeFromFile(file?.uri);
    } catch (error) {
      if (!DocumentPicker.isCancel(error)) {
      }
    } finally {
      modalRef.current?.close();
    }
  };


  const footerComponent = () => (
    <View style={viewStyle.container}>
        <Button
          type="secondary_default"
          appearance="button_medium"
          label={{key: 'PhotoLibrary.Button'}}
          onPress={chooseImage}
        />
        <Button
          type="secondary_default"
          appearance="button_medium"
          label={{key: 'ChooseFromFiles.Button'}}
          onPress={handleDocumentSelection}
        />
        <Button
          type="primary_default"
          appearance="button_medium"
          label={{key: 'Cancel.Button'}}
          onPress={closeActionSheet}
        />
      </View>
  );

  return (
    <Sheet ref={modalRef} title={{key: 'QRFlow.Image.Title'}} footerComponent={footerComponent()}>

    </Sheet>
  );
};

export default React.memo(GalleryActionSheet);
