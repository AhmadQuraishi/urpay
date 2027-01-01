import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Button from 'src/v2/components/atoms/button';
import Icon from 'src/v2/components/atoms/media/icon';
import CodeField from '../../components/codeField';
import styles from './styles';
import { BUTTON_APPEARANCE } from 'src/v2/components/atoms/button/constants';
import Card from 'src/v2/components/atoms/card';

export interface IReferralTabProps {
    referralCode: string | null;
    onCopyCode: () => void;
    onShare: () => void;
}

const ReferralTab: React.FC<IReferralTabProps> = ({
    referralCode,
    onCopyCode,
    onShare,
}) => {
    const viewStyle = useStyle(styles);

    return (
        <Card style={viewStyle.container}>
            {/* Illustration */}
            <View style={viewStyle.illustrationContainer}>
                <Icon name="referralCodeIllustration#revamp" width={140} height={140} />
            </View>

            {/* Title and Description */}
            <Title
                label={{ key: 'Referral.AdultRef.Title2' }}
                textSize="XL"
                style={viewStyle.title}
                align="center"
            />
            <SubTitle
                label={{ key: 'Referral.AdultRef.Description2' }}
                style={viewStyle.description}
                align="center"
            />

            {/* Invitation Code Field */}
            <CodeField
                label={{ key: 'Referral.AdultRef.Label4' }}
                value={referralCode}
                onCopy={onCopyCode}
            />

            {/* Share Button */}
            <Button
                label={{ key: 'ShareCode.Button' }}
                appearance={BUTTON_APPEARANCE.LARGE}
                onPress={onShare}
                disabled={!referralCode}
                style={viewStyle.shareButton}
            />
        </Card>
    );
};

export default React.memo(ReferralTab);
