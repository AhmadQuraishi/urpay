import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import QRCodeStyled from 'react-native-qrcode-styled';
import styles from './styles';
import Button from 'src/v2/components/atoms/button';

export interface ReceiveQRCodeProps {
  qrData: string;
  onShare: () => void;
  onSave: () => void;
  userName: string;
  userVirtualIBAN: string;
  containerStyle?: StyleProp<ViewStyle>;
  qrContainerStyle?: StyleProp<ViewStyle>;
  pieceSize?: number;
  logoPositionX?: number;
  logoPositionY?: number;
  cornerRadius?: number;
  innerCornerRadius?: number;
  pieceBorderRadius?: number;
}

const ReceiveQRCode: React.FC<ReceiveQRCodeProps> = ({
  qrData,
  onShare,
  onSave,
  userName,
  userVirtualIBAN,
  containerStyle,
  qrContainerStyle,
  pieceSize = 6.5,
  logoPositionX = 20,
  logoPositionY = 25,
  cornerRadius = 16,
  innerCornerRadius = 6,
  pieceBorderRadius = 3,
}) => {
  const viewStyle = useStyle(styles);
  const [qrSize, setQrSize] = React.useState(0);

  const onQRCodeLayout = (event: any) => {
    setQrSize(event.nativeEvent.layout.height);
  };

  return (
    <View style={[viewStyle.container, containerStyle]}>
      <View style={viewStyle.userInfoContainer}>
        <Text
          label={userName}
          textSize="XXL"
          style={viewStyle.userName}
          align="center"
          color={viewStyle.content_body}
        />
        <Text
          label={userVirtualIBAN || '---'}
          textSize="M"
          align="center"
          style={viewStyle.userIBAN}
          color={viewStyle.content_paragraph}
        />
      </View>
      <View style={[viewStyle.qrCodeContainer, qrContainerStyle]}>
        <QRCodeStyled
          data={qrData}
          style={viewStyle.qrSvg}
          padding={0}
          pieceSize={pieceSize}
          pieceBorderRadius={pieceBorderRadius}
          isPiecesGlued
          color={viewStyle.content_body}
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
      <Text
        label={{key: 'neopProfile.ScanQr.Description'}}
        textSize="M"
        style={viewStyle.description}
        color={viewStyle.content_heading}
      />
      <View style={viewStyle.optionContainer}>
        <Button
          iconName="ShareTransactonDetal"
          label={{key: 'Share.Button'}}
          iconFill={viewStyle.content_action}
          onPress={onShare}
          appearance="button_medium"
          type="secondary_default"
        />
        <Button
          iconName="ArrowDownload"
          label={{key: 'Save.Button'}}
          iconFill={viewStyle.content_action}
          onPress={onSave}
          appearance="button_medium"
          type="secondary_default"
        />
      </View>
    </View>
  );
};

export default React.memo(ReceiveQRCode);
