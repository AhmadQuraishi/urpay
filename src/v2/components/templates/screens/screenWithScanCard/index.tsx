import { Platform, View } from "react-native";
import Screen from "../screen";
import { IScreenProps } from "../screen";
import { Camera, useCameraDevice, useCameraPermission } from "react-native-vision-camera";
import AppleCardCamera, { IAppleCardCameraRef } from "src/v2/components/molecules/appleCardCamera";
import { useTranslation } from "react-i18next";
import React, { useMemo } from "react";
import Text from "src/v2/components/atoms/text";
import useScreenWithScanCardController from "./controller";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import { AppStylesV2 } from "src/AppV2.style";
import { useTheme } from "src/Theme/useTheme";
import Button from "src/v2/components/atoms/button";

export interface IScreenWithScanCardProps extends IScreenProps {
    action: () => void;
    onSuccess: (data: any) => void;
}
const ScreenWithScanCard: React.FC<IScreenWithScanCardProps> = ({ headerProps, footerProps, action, onSuccess }) => {
    const { t } = useTranslation();
    const { handleCardScanned, onTextRead, cameraRef, processing, scannedAlready, scannerRef, goBack, device, photoOutput, onCameraReady } = useScreenWithScanCardController(onSuccess);
    const viewStyle = useStyle(styles);
    const combinedFooterProps = useMemo(() => ({
        secondaryButton: {
            label: { key: 'EnterDetailsManually.Button' },
            onPress: action,
            loading: processing,
            
        },

        ...footerProps,
        style:viewStyle.footerContainer,

    }), [action]);

    const combinedHeaderProps = useMemo(() => ({
        closeIndicator: 'POP' as any,
        // style: viewStyle.headerContainer,
        ...headerProps,            
        type:"action" as "action"
    }), [headerProps]);

    return (
        <Screen headerProps={combinedHeaderProps} footerProps={combinedFooterProps} style={viewStyle.headerContainer} contentStyle={viewStyle.container}>
            <View
                style={viewStyle.cameraContainer}>
                <View
                    style={viewStyle.cameraFrame}
                />

                {Platform.OS === 'ios' ? (
                    <AppleCardCamera
                        ref={scannerRef}
                        onCardScanned={handleCardScanned}
                    />
                ) : device ? (
                    <Camera
                        ref={cameraRef}
                        device={device}
                        isActive={!scannedAlready}
                        outputs={[photoOutput]}
                        onPreviewStarted={onCameraReady}
                        style={viewStyle.camera}
                    />
                ) : null}
            </View>
            <Text
                label={t('neoC&p.ScanD.Hint1')}
                style={{ marginVertical: 24 }}
                align={'center'}
                textSize="XS"
                color={viewStyle.textColor}
            />


        </Screen>
    );
};

export default React.memo(ScreenWithScanCard);