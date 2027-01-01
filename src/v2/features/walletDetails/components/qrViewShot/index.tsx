import React, {forwardRef, useImperativeHandle, useMemo, useRef} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import ViewShot, {CaptureOptions} from 'react-native-view-shot';
import {useStyle} from 'src/Theme/useStyle';
import Divider from 'src/v2/components/atoms/divider';
import Header from 'src/v2/components/atoms/header';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import QrCode from 'src/v2/components/molecules/qrCode';
import styles from './styles';

export interface QRViewShotRef {
  capture: () => Promise<string | undefined>;
}

interface QRViewShotProps {
  style?: StyleProp<ViewStyle>;
  options?: CaptureOptions;
  data: {
    name: string;
    iban: string;
    qrCode: string | boolean;
  };
}

const QRViewShot = forwardRef<QRViewShotRef, QRViewShotProps>(
  ({style, options, data}, ref) => {
    const viewShotRef = useRef<ViewShot>(null);
    const viewStyle = useStyle(styles);

    useImperativeHandle(ref, () => ({
      async capture() {
        if (!viewShotRef.current) {
          return undefined;
        }

        try {
          return await viewShotRef?.current?.capture?.();
        } catch (error) {
          console.error('ViewShot capture failed:', error);
          return undefined;
        }
      },
    }));

    const combinedStyle = useMemo(() => {
      return [viewStyle.screenStyle, style];
    }, [style, viewStyle.screenStyle]);
    return (
      <ViewShot
        ref={viewShotRef}
        style={combinedStyle}
        options={{
          format: 'jpg',
          quality: 0.9,
          ...options,
        }}>
        <View style={viewStyle.container}>
          <Header headerStyle="SCREEN" label={data.name} />

          <View style={viewStyle.textContainer}>
            <SubTitle
              label={{key: 'MoneyRE.AccountDetails.Label1'}}
              textSize="XS"
            />
            <Text label={{key: 'AlrajhiBank.Label'}} />
            <Divider type="screen_divider" />
          </View>

          <View style={viewStyle.textContainer}>
            <SubTitle label={{key: 'MoneyRE.AccountDetails.Label2'}} />
            <Text label={data.iban} />
            <Divider type="screen_divider" />
          </View>

          {typeof data.qrCode === 'string' && <QrCode qrData={data.qrCode} />}
        </View>
      </ViewShot>
    );
  }
);

export default React.memo(QRViewShot);
