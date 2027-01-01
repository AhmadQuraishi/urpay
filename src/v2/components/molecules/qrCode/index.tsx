import React from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import QRCodeStyled from 'react-native-qrcode-styled';
import {useTheme} from 'src/Theme/useTheme';

export interface ReceiveQRProps {
  qrData: string;
  containerStyle?: StyleProp<ViewStyle>;
  pieceSize?: number;
  logoPositionX?: number;
  logoPositionY?: number;
  cornerRadius?: number;
  innerCornerRadius?: number;
  pieceBorderRadius?: number;
  color?: string;
  skeleton?: boolean;
}

const QRCode: React.FC<ReceiveQRProps> = ({
  qrData,
  containerStyle,
  pieceSize = 6.5,
  logoPositionX = 20,
  logoPositionY = 25,
  cornerRadius = 16,
  innerCornerRadius = 6,
  pieceBorderRadius = 3,
  color,
}) => {
  const [qrSize, setQrSize] = React.useState(0);
  const {AppStylesV2} = useTheme();

  const onQRCodeLayout = (event: any) => {
    setQrSize(event.nativeEvent.layout.height);
  };

  return (
    <View style={containerStyle} onLayout={onQRCodeLayout}>
      <QRCodeStyled
        data={qrData}
        padding={0}
        pieceSize={pieceSize}
        pieceBorderRadius={pieceBorderRadius}
        isPiecesGlued
        color={color || AppStylesV2.content_heading}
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
  );
};

export default React.memo(QRCode);
