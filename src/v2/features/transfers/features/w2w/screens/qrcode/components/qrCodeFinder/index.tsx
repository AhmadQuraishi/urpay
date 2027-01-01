import React from 'react';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/v2/components/atoms/button';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import styles from './styles';

interface QRCodeFinderProps {
  width: number;
  height: number;
  borderColor?: string;
  borderWidth?: number;
  warning?: string | null;
  onEnableCamera?: () => void;
}

const QRCodeFinder: React.FC<QRCodeFinderProps> = ({
  width,
  height,
  borderColor = 'white',
  borderWidth = 4,
  warning,
  onEnableCamera,
}) => {
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.container}>
      <View
        style={[
          viewStyle.finder,
          {
            width,
            height,
            borderColor,
            borderWidth,
          },
        ]}
      />
      {warning && onEnableCamera && (
        <View style={viewStyle.warningContainer}>
          <Text
            align="center"
            label={warning}
            style={viewStyle.warningText}
            color={viewStyle.content_inverted}
          />
          <PageSpace size={11} />
          <Button
            iconName="CameraScanQrCode"
            iconFill={viewStyle.content_inverted}
            label={{key: 'Enable Camera'}}
            onPress={onEnableCamera}
            type="primary_default"
          />
        </View>
      )}
    </View>
  );
};

export default React.memo(QRCodeFinder);
