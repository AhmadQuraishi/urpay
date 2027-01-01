import React, {useRef, useEffect} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import ViewShot from 'react-native-view-shot';
import QRCodeStyled from 'react-native-qrcode-styled';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import Image from 'src/v2/components/atoms/media/image';
import View from 'src/v2/components/atoms/view';
import styles from './styles';

export interface QRCodeViewShotProps {
  userName: string;
  qrData: string;
  onCaptureImage?: (uri: string) => void;
  delay?: number;
  pieceSize?: number;
  containerStyle?: StyleProp<ViewStyle>;
  qrContainerStyle?: StyleProp<ViewStyle>;
  logoPositionX?: number;
  logoPositionY?: number;
  cornerRadius?: number;
  innerCornerRadius?: number;
  pieceBorderRadius?: number;
}

const QRCodeViewShot: React.FC<QRCodeViewShotProps> = ({
  delay = 500,
  userName,
  qrData,
  onCaptureImage,
  pieceSize = 6.5,
  containerStyle,
  qrContainerStyle,
  logoPositionX = 20,
  logoPositionY = 25,
  cornerRadius = 16,
  innerCornerRadius = 6,
  pieceBorderRadius = 3,
}) => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const viewRef = useRef<ViewShot>(null);
  const [qrSize, setQrSize] = React.useState(0);

  useEffect(() => {
    const timer = setTimeout(async () => {
      const current = viewRef.current;
      if (current && typeof current.capture === 'function' && onCaptureImage) {
        try {
          const uri = await current.capture();
          onCaptureImage(uri);
        } catch (err) {
          console.error('QRCodeViewShot capture failed:', err);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [onCaptureImage, delay]);

  const generateRandomInteger = () => {
    const lowCeil = 10000;
    const highFloor = 100000000;
    return Math.floor(lowCeil + Math.random() * (highFloor - lowCeil));
  };

  const captureOptions = {
    fileName: `urpay-${generateRandomInteger()}-qrcode`,
    format: 'jpg' as const,
    quality: 0.9,
  };

  const onQRCodeLayout = (event: any) => {
    setQrSize(event.nativeEvent.layout.height);
  };

  return (
    <ViewShot
      ref={viewRef}
      style={[viewStyle.container, containerStyle]}
      options={captureOptions}>
      <View style={viewStyle.contentContainer}>
        <View style={[viewStyle.ticketTopContainer, qrContainerStyle]}>
          <View style={viewStyle.logoContainer}>
            <Image
              name="shareurpaylogo"
              style={viewStyle.logoImage}
            />
          </View>
          <Text
            weight="bold"
            textSize="L"
            align="center"
            numberOfLines={2}
            style={viewStyle.userName}
            label={userName}
          />
          <View style={viewStyle.qrCodeContainer}>
            <QRCodeStyled
              data={qrData}
              style={viewStyle.qrSvg}
              padding={0}
              pieceSize={pieceSize}
              pieceBorderRadius={pieceBorderRadius}
              isPiecesGlued
              color={AppStylesV2.content_heading}
              pieceScale={1.02}
              preserveAspectRatio="none"
              outerEyesOptions={{
                topLeft: {
                  borderRadius: [cornerRadius, cornerRadius, 0, cornerRadius],
                },
                topRight: {
                  borderRadius: [cornerRadius, cornerRadius, cornerRadius, 0],
                },
                bottomLeft: {
                  borderRadius: [cornerRadius, 0, cornerRadius, cornerRadius],
                },
              }}
              innerEyesOptions={{
                topLeft: {
                  borderRadius: [
                    innerCornerRadius,
                    innerCornerRadius,
                    0,
                    innerCornerRadius,
                  ],
                },
                topRight: {
                  borderRadius: [
                    innerCornerRadius,
                    innerCornerRadius,
                    innerCornerRadius,
                    0,
                  ],
                },
                bottomLeft: {
                  borderRadius: [
                    innerCornerRadius,
                    0,
                    innerCornerRadius,
                    innerCornerRadius,
                  ],
                },
              }}
              logo={{
                href: require('src/assets/img/UrPayLogo2.png'),
                padding: 0,
                scale: 0.8,
                width: 60,
                x: qrSize / 2 - logoPositionX,
                y: qrSize / 2 - logoPositionY,
              }}
            />
          </View>
        </View>
        <View style={viewStyle.footerContainer}>
          <Icon
            name="UrpayLogo"
            width={120}
            height={88}
            fill={AppStylesV2.background_light}
            style={viewStyle.footerLogo}
          />
        </View>
      </View>
    </ViewShot>
  );
};

export default React.memo(QRCodeViewShot);
