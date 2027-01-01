import React from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import { useController } from './controller';
import Button from 'src/v2/components/atoms/button';
import ShareESimQR from '../../components/shareESimQR';
import { getPackageDisplayName } from '../../utils';

const ESimSuccessScreen: React.FC = () => {
    const {
        isSupportedEsim,
        isRecharge,
        orderData,
        isShareTriggered,
        setIsShareTriggered,
        handleDonePress,
        handleActivatePress,
        handleShare,
    } = useController();

    return (
        <>
            <ScreenWithSuccess
                titleLabel={{ key: 'SuccessMsg.Title' }}
                messageLabel={{
                    key: isRecharge
                        ? 'neopC&P.Rech.SuccessMsg1'
                        : 'SuccessScreen.esim.Description'
                }}
                secondaryButton={isSupportedEsim && orderData ? {
                    label: { key: 'Activate.Button' },
                    onPress: handleActivatePress,
                } : undefined}
                primaryButton={{
                    label: { key: 'General.Done' },
                    onPress: handleDonePress,
                }}
            >
                <Button iconName='offersV2_shareBtn' type={'hero_default_1'} label={{ key: 'Share.Button' }} onPress={handleShare} />
            </ScreenWithSuccess>

            {isShareTriggered && orderData &&
                <ShareESimQR
                    qrCode={orderData.qrCode}
                    packageName={getPackageDisplayName(orderData)}
                    packageType={orderData.packageCategory}
                    dataAmount={orderData.dataAllocated}
                    dataUnit={orderData.dataUnit}
                    expiryDate={orderData.endDate}
                    smdpAddress={orderData.smdpAddress}
                    setIsShareTriggered={setIsShareTriggered}
                    activationCode={orderData.activationCode} />
            }
        </>

    );
};

export default ESimSuccessScreen;
