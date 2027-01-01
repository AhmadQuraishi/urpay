import React, { useCallback, useEffect } from 'react';
import { View } from 'react-native';
import Text from 'src/v2/components/atoms/text';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import styles from './styles';
import ViewShot from 'react-native-view-shot';
import { Util } from 'urpay/utils/index';
import { Image } from 'react-native';
import Icon from 'src/v2/components/atoms/media/icon';
import { t } from 'i18next';

type ShareESimQRProps = {
    setIsShareTriggered: (isShareTriggered: boolean) => void;
    qrCode: string;
    packageName?: string;
    packageType?: string;
    dataAmount?: number;
    dataUnit?: string;
    expiryDate?: string;
    smdpAddress?: string;
    activationCode?: string;
};

/**
 * Reusable component for sharing eSIM QR codes.
 * Custom implementation using ViewShot for full layout control.
 */
const ShareESimQR: React.FC<ShareESimQRProps> = ({
    setIsShareTriggered,
    qrCode,
    packageName,
    dataAmount,
    dataUnit,
    expiryDate,
    smdpAddress,
    activationCode,
}) => {

    const onCaptureImage = useCallback(
        (uri: string) => {
            Util.Functions.ShareImage(t('MoneyReq.ShareCode.Title'), uri, 'urpay');
            setIsShareTriggered(false);
        },
        []
    );

    const { AppStylesV2 } = useTheme();
    const style = useStyle(styles);

    const viewRef = React.useRef<ViewShot>(null);
    const captureOptions = {
        fileName: `urpay-${Util.Functions.GenerateRandomKey()}-esim-qrcode`,
        format: 'jpg' as const,
        quality: 0.9,
    };

    useEffect(() => {
        setTimeout(async () => {
            if (viewRef.current) {
                try {
                    const uri = await viewRef.current?.capture?.() ?? '';
                    onCaptureImage?.(uri);
                } catch (err) {
                    console.error('onCaptureImage', err);
                }
            }
        }, 500);
    }, [onCaptureImage, 500]);

    return (
        <ViewShot
            ref={viewRef}
            options={captureOptions}
            style={style.refContainer}>
            <View style={style.shareContainer}>
                <View style={style.qrContainer}>
                    <View style={style.logoContainer}>
                        <Icon name="UrpayLogoNoFill" width={56} height={13} fill={AppStylesV2.button_action} />
                    </View>
                    <Image
                        source={{ uri: `data:image/png;base64,${qrCode}` }}
                        style={style.qrImage}
                        resizeMode="contain"
                    />
                </View>
                <View style={style.detailsContainer}>
                    <View style={style.detailsRow}>
                        <View style={style.leftColumn}>
                            <Text
                                label={packageName ? { key: packageName } : ''}
                                textSize="XS"
                                weight="medium"
                                color={AppStylesV2.content_paragraph}
                            />
                            <Text
                                label={dataAmount ? { key: `${dataAmount} ${dataUnit}` } : ''}
                                textSize="S"
                                weight="bold"
                            />
                        </View>
                        <View style={style.rightColumn}>
                            <Text
                                label={expiryDate ? { key: 'ExpiresOn.Status', interpolationMap: { value: expiryDate } } : ''}
                                textSize="XS"
                                weight="medium"
                                color={AppStylesV2.content_paragraph} />
                            <Text
                                label={expiryDate ? { key: expiryDate } : ''}
                                textSize="S"
                                weight="bold"
                            />
                        </View>
                    </View>
                    <View style={style.detailsRow}>
                        <View style={style.leftColumn}>
                            <Text
                                label={ { key: 'neoC&P.eSimDDP.Label5'}}
                                textSize="XS"
                                color={AppStylesV2.content_paragraph}
                            />
                            <Text
                                label={smdpAddress ? { key:
                                        smdpAddress === 'smdpAddress'
                                            ? 'neoC&P.Global.Label'
                                            : smdpAddress, } : ''}
                                textSize="XS"
                                color={AppStylesV2.content_heading}
                                numberOfLines={1}
                                style={[style.codeText, style.truncatedValue]}
                            />
                        </View>
                        <View style={style.rightColumn}>
                            <Text
                                label={activationCode ? { key: 'neoC&P.eSimDDP.Label6' } : ''}
                                textSize="XS"
                                color={AppStylesV2.content_paragraph}
                            />
                            <Text
                                label={activationCode ? { key: activationCode } : ''}
                                textSize="XS"
                                color={AppStylesV2.content_heading}
                                numberOfLines={1}
                                style={[style.codeText, style.truncatedValue]}
                            />
                        </View>
                    </View>
                </View>

            </View>
        </ViewShot>
    );
};

export default ShareESimQR;

