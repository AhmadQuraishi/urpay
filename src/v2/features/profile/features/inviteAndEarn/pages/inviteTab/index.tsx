import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Button from 'src/v2/components/atoms/button';
import Link from 'src/v2/components/atoms/link';
import Card from 'src/v2/components/atoms/card';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import QRCodeStyled from 'react-native-qrcode-styled';
import CodeField from '../../components/codeField';
import styles from './styles';
import { BUTTON_APPEARANCE } from 'src/v2/components/atoms/button/constants';
import { ActivityIndicator } from 'react-native';

export interface IInviteTabProps {
    link: string | null;
    referralCode: string | null;
    onCopyLink: () => void;
    onCopyCode: () => void;
    onShare: () => void;
    onTermsPress: () => void;
    earnedAmount: number;
    registeredUsers: number;
    loading?: boolean;
}

const InviteTab: React.FC<IInviteTabProps> = ({
    link,
    referralCode,
    onCopyLink,
    onCopyCode,
    onShare,
    onTermsPress,
    earnedAmount,
    registeredUsers,
    loading = false,
}) => {
    const viewStyle = useStyle(styles);

    return (
        <View style={viewStyle.container}>
            {/* QR Code Section */}
            <Card style={viewStyle.qrCard}>
                <View style={viewStyle.qrContainer}>
                    {link ? (
                        <QRCodeStyled
                            data={link}
                            style={viewStyle.qrCode}
                            padding={0}
                            pieceSize={5}
                            pieceBorderRadius={2}
                            isPiecesGlued
                            color={viewStyle.qrColor}
                            pieceScale={1.02}
                            outerEyesOptions={{
                                topLeft: {
                                    borderRadius: [12, 12, 0, 12],
                                },
                                topRight: {
                                    borderRadius: [12, 12, 12, 0],
                                },
                                bottomLeft: {
                                    borderRadius: [12, 0, 12, 12],
                                },
                            }}
                            innerEyesOptions={{
                                topLeft: {
                                    borderRadius: [4, 4, 0, 4],
                                },
                                topRight: {
                                    borderRadius: [4, 4, 4, 0],
                                },
                                bottomLeft: {
                                    borderRadius: [4, 0, 4, 4],
                                },
                            }}
                            logo={{
                                href: require('src/assets/img/UrPayLogo2.png'),
                                padding: 0,
                                scale: 0.8,
                                width: 50,
                            }}
                        />
                    ) : (
                        <View style={viewStyle.qrPlaceholder}>
                            <ActivityIndicator size="large" color={viewStyle.loaderColor} />
                        </View>
                    )}
                </View>

                {/* Title and Description */}
                <Title
                    label={{ key: 'Referral.AdultRef.Title' }}
                    textSize="XL"
                    style={viewStyle.title}
                    align="center"
                />
                <SubTitle
                    label={{ key: 'Referral.AdultRef.Description' }}
                    style={viewStyle.description}
                    align="center"
                />

                {/* Terms & Conditions Link */}
                <Link
                    label={{ key: 'TNC.Button' }}
                    onPress={onTermsPress}
                    textSize="S"
                    style={viewStyle.termsLink}
                />

                {/* Invitation Link Field */}
                <CodeField
                    label={{ key: 'Referral.Link.Label2' }}
                    value={link}
                    onCopy={onCopyLink}
                />

                {/* Invitation Code Field */}
                <View style={viewStyle.codeFieldSpacing}>
                    <CodeField
                        label={{ key: 'Referral.AdultRef.Label4' }}
                        value={referralCode}
                        onCopy={onCopyCode}
                    />
                </View>

                {/* Share Button */}
                <Button
                    label={{ key: 'Share.Button' }}
                    appearance={BUTTON_APPEARANCE.LARGE}
                    onPress={onShare}
                    disabled={!link}
                    style={viewStyle.shareButton}
                />
            </Card>
            {/* Earnings Section */}
            <Card style={viewStyle.earningsCard}>
                <Text
                    label={{ key: 'Referral.AdultRef.Label2' }}
                    align="center"
                    style={viewStyle.earningsLabel}
                    textSize='S'
                />
                <AmountLabel
                    amount={earnedAmount}
                    currency="SAR"
                    amountSize="XXL"
                    currencySize="L"
                    skeleton={loading}
                />
                <SubTitle
                    label={{
                        key: 'Referral.AdultRef.Label3',
                        interpolationMap: { value: registeredUsers },
                    }}
                    textSize="S"
                 
                />
            </Card>
        </View>
    );
};

export default React.memo(InviteTab);
