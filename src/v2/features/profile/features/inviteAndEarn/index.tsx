import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { useMemo } from 'react';
import useInviteAndEarnController from './controller';
import InviteTab from './pages/inviteTab';
import ReferralTab from './pages/referralTab';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import QRCodeViewShot from 'src/components/QRCodeViewShot';
import { useSelector } from 'react-redux';
import { getUserFirstNameAndLastNameBasedOnLang } from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils';
import React from 'react';

const InviteAndEarn: React.FC = () => {
    const headerProps: IScreenHeaderProps = useMemo(
        () => ({
            headerLabel: { key: 'Referral.NewVER.Header' },
            closeIndicator: 'POP',
        }),
        [],
    );

    const viewStyle = useStyle(styles);
    const firstNameAndLastNameBasedOnLang = useSelector(
        getUserFirstNameAndLastNameBasedOnLang,
    );

    const {
        chipsList,
        link,
        referralCode,
        earnedAmount,
        registeredUsers,
        loading,
        onCopyLink,
        onCopyCode,
        onShare,
        onShareCode,
        onTermsPress,
        selectedTabIndex,
        onTabPress,
        isBranchIOEntitled,
        // Share modal
        shareModalRef,
        onCloseShareModal,
        onShareInvitation,
        onShareQRCode,
        shouldCaptureQR,
        onCaptureQRImage,
        filterProps
    } = useInviteAndEarnController();

    const tabContent = useMemo(
        () => {
            const tabs = [
                <InviteTab
                    key="invite"
                    link={link}
                    referralCode={referralCode}
                    onCopyLink={onCopyLink}
                    onCopyCode={onCopyCode}
                    onShare={onShare}
                    onTermsPress={onTermsPress}
                    earnedAmount={earnedAmount}
                    registeredUsers={registeredUsers}
                    loading={loading}
                />,
                <ReferralTab
                    key="referral"
                    referralCode={referralCode}
                    onCopyCode={onCopyCode}
                    onShare={onShareCode}
                />,
            ];

            return isBranchIOEntitled ? tabs : tabs.slice(1);
        },
        [
            link,
            referralCode,
            onCopyLink,
            onCopyCode,
            onShare,
            onShareCode,
            onTermsPress,
            earnedAmount,
            registeredUsers,
            loading,
            isBranchIOEntitled,
            
        ],
    );

    return (
        <>
            <ScreenWithScroll
                headerProps={headerProps}
                filterProps={filterProps}>
                {tabContent[selectedTabIndex]}
            </ScreenWithScroll>

            {/* Share Options Modal */}
            <InfoModal
                ref={shareModalRef}
                isOpen={false}
                onClose={onCloseShareModal}
                titleLabel={{ key: 'Referral.Options.Title' }}
                messageLabel={{ key: 'Referral.Options.Description' }}
                icon={{
                    name: 'Share',
                    iconSize: { width: 48, height: 48 },
                }}
                primaryButton={{
                    label: { key: 'GotIt.Button' },
                    action: onShareInvitation,
                    type: BUTTON_TYPES.PRIMARY_DEFAULT,
                }}
                secondaryButton={{
                    label: { key: 'ShareQRCode.Button' },
                    action: onShareQRCode,
                    type: BUTTON_TYPES.SECONDARY_DEFAULT,
                }}
            />

            {/* QR Code View Shot for Image Capture */}
            {link && shouldCaptureQR && (
                <QRCodeViewShot
                    onCaptureImage={onCaptureQRImage}
                    qrData={link}
                    userName={firstNameAndLastNameBasedOnLang}
                    containerStyle={viewStyle.qrViewShotContainer}
                    urpayIconContainerStyle={viewStyle.urpayIconContainer}
                    pieceSize={9}
                    delay={Util.Functions.IsIOS() ? 500 : 1000}
                    type=""
                    logoPositionX={0}
                    logoPositionY={0}
                    amount=""
                    expDate=""
                />
            )}
        </>
    );
};

export default React.memo(InviteAndEarn) ;