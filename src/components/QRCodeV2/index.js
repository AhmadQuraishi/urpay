import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import QRCodeStyled from 'react-native-qrcode-styled';

import {style} from './style';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import 'text-encoding';

type Props = {
  data?: any,
  pieceSize?: number,
  cornerRadius?: number,
  innerCornerRadius?: number,
  containerStyle?: any,
  logoPositionX?: number,
  logoPositionY?: number,
  pieceBorderRadius?: number,
};

const QRCode = (props: Props) => {

  const {AppStylesV2} = useTheme()
  const styles = useStyle(style)
  const {data, pieceSize, cornerRadius = 16, innerCornerRadius = 6, logoPositionX = 20, logoPositionY = 25, pieceBorderRadius = 3} = props;
  const [size, setSize] = React.useState(0);
  const onLayout = (event) => {
    setSize(event.nativeEvent.layout.height);
  };

  return (
    <View
      {...getTestId('View.c9277c38-80f9-4581-843d-3c492e39a7f3')}
      style={[styles.container, props.containerStyle]}
      onLayout={onLayout}>
      <QRCodeStyled
        {...getTestId('QRCodeStyled.b4c3742c-ceb6-4f37-a1b8-829879143599')}
        data={data || 'Sample QR Codes data here'}
        style={styles.svg}
        padding={0}
        pieceSize={pieceSize || 8}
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
          href: require('../../assets/img/UrPayLogo2.png'),
          padding: 0,
          scale: 0.8,
          width: 60,
          x: (size / 2) - logoPositionX,
          y: (size / 2) - logoPositionY,
        }}
      />
    </View>
  );
};

export default QRCode;
