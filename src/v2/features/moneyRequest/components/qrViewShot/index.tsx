import React, {forwardRef, useImperativeHandle, useMemo, useRef} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import ViewShot, {CaptureOptions} from 'react-native-view-shot';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import QrCode from 'src/v2/components/molecules/qrCode';
import styles from './styles';
import Icon from 'src/v2/components/atoms/media/icon';
import {AppStylesV2} from 'src/AppV2.style';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import Card from 'src/v2/components/atoms/card';
import {Util} from 'urpay/utils/index';

export interface QRViewShotRef {
  capture: () => Promise<string | undefined>;
}

interface IQRViewShotProps {
  style?: StyleProp<ViewStyle>;
  options?: CaptureOptions;
  data: {
    qrCode: string;
    userName?: string;
    amount?: string;
    expiryDate?: string;
  };
}



const QRViewShot = forwardRef<QRViewShotRef, IQRViewShotProps>(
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
          return undefined;
        }
      },
    }));

    const combinedStyle = useMemo(() => {
      return [viewStyle.screenStyle, style];
    }, [style, viewStyle.screenStyle]);

    // CardDetails data for Amount and Expiration

    const detailsData = useMemo(() => {
      if (!data) return [];

      return [
        {
          id: 'from',
          title: {key: 'neopMoneyReq.CodeDet.Label2'},
          subtitle: data.userName,
        },
        {
          id: 'amount',
          title: {key: 'neopMoneyReq.Scan.Label2'},
          subtitle: Util.Functions.MoneyFormat(Number(data.amount)),
        },
        {
          id: 'expiration',
          title: {key: 'neopMoneyReq.Scan.Label3'},
          subtitle: data.expiryDate,
        },
      ];
    }, [data]);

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
          {/* Logo at the top */}
          <View style={viewStyle.logoContainer}>
            <Icon
              name="UrpayLogoNoFill"
              width={126}
              height={35}
              fill={AppStylesV2.content_inverted}
            />
          </View>

          {/* Card with title "Money Request", QR code, and details */}
          <Card style={viewStyle.card}>
            <View style={viewStyle.cardContent}>
              {/* Title */}
              <Text
                label={{key: 'neopMoneyReq.List.Header'}}
                textSize="L"
                color={AppStylesV2.content_heading}
                style={viewStyle.cardTitle}
              />

              {/* QR Code */}
              {data.qrCode && (
                <View style={viewStyle.qrCodeWrapper}>
                  <QrCode qrData={data.qrCode} />
                </View>
              )}
            </View>

            <Text
              label={{key: 'neopMoneyReq.Scan.Title'}}
              textSize="M"
              color={AppStylesV2.content_heading}
              style={viewStyle.shareTitle}
            />

            {/* Card Details with Amount and Expiration */}
            {detailsData.length > 0 && (
              <CardDetails
                header={{label: {key: 'neopMoneyReq.Scan.Label1'}}}
                data={detailsData}
                cellType={CellType.KEY_VAL_CELL_VIEW}
                withCard={false}
              />
            )}
          </Card>
        </View>
      </ViewShot>
    );
  }
);

export default React.memo(QRViewShot);
