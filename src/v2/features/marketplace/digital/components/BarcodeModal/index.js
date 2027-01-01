import React, {useState, useEffect} from 'react';
import {
  Modal,
  View,
  Image,
  TouchableWithoutFeedback,
} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/components/TextV2/TextV2';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import API from 'urpay/api';
import IconV2 from 'src/components/IconsV2';

const defaultImage = require('src/assets/img/defaultImgOption1.png');

const BarcodeModal = ({
  visible,
  onClose,
  incrementId,
  serialNumber,
  storeName = '',
  storeImage,
}) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [barcodeImage, setBarcodeImage] = useState(null);
  const [imageDimensions, setImageDimensions] = useState({
    width: 96,
    height: 100,
  });
  const styles = useStyle(style);

  useEffect(() => {
    if (visible && incrementId && serialNumber) {
      fetchBarcodeImage();
    }
  }, [visible, incrementId, serialNumber]);

  const fetchBarcodeImage = async () => {
    try {
      const response = await API.API_Calls.Store.getVoucherBarcodeImage(
        incrementId?.toString(),
        serialNumber?.toString()
      );
      if (response && response.body && response.body.image) {
        setBarcodeImage(response.body.image);
      }
    } catch (err) {
      console.error('Error fetching barcode image:', err);
    }
  };

  const handleImageLoad = (event) => {
    const {width, height} = event.nativeEvent.source;
    const aspectRatio = width / height;
    // Determine if it's QR code or barcode based on aspect ratio
    // QR codes are typically square (aspect ratio close to 1)
    // Barcodes are rectangular (aspect ratio > 1.5)
    if (aspectRatio > 1.5) {
      setImageDimensions({
        width: 221,
        height: 102,
      });
    } else {
      setImageDimensions({
        width: 96,
        height: 100,
      });
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContainer}>
              <View style={styles.urpayLogoTopLeft}>
                <IconV2
                  name={'GradientLogo'}
                  width={133}
                  height={222}
                  style={styles.urpayLogo}
                />
              </View>

              <View style={styles.urpayLogoBottomRight}>
                <IconV2
                  name={'GradientLogo'}
                  width={127}
                  height={211}
                  style={styles.urpayLogo}
                />
              </View>

              <View style={styles.modalContent}>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <IconV2
                    name={'CloseCircleV2'}
                    size={20}
                    fill={AppStylesV2.background_light_10}
                    color={AppStylesV2.content_inverted}
                  />
                </TouchableOpacity>

                <View style={styles.barcodeContainer}>
                  <View style={styles.storeLogoContainer}>
                    <Image
                      style={[
                        styles.storeLogo,
                        !storeImage && styles.defaultImage,
                      ]}
                      source={
                        storeImage
                          ? {
                              uri: storeImage,
                            }
                          : defaultImage
                      }
                    />
                  </View>

                  <Text size={16} weight="bold" style={styles.storeNameText}>
                    {storeName}
                  </Text>

                  {barcodeImage ? (
                    <Image
                      source={{uri: barcodeImage}}
                      style={[
                        styles.qrCode,
                        {
                          width: imageDimensions.width,
                          height: imageDimensions.height,
                        },
                      ]}
                      onLoad={handleImageLoad}
                      resizeMode="contain"
                    />
                  ) : null}
                </View>

                <Text size={11} weight="regular" style={styles.instructionText}>
                  {t(
                    'UrpayStore.Barcode.Hint',
                    'Show this barcode at the store counter to claim your purchase.'
                  )}
                </Text>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default BarcodeModal;
