import React, { useMemo } from 'react';
import { View } from 'react-native';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import BankCard from 'src/v2/components/molecules/bankCard';
import InputField from 'src/v2/components/atoms/inputField';
import Button from 'src/v2/components/atoms/button';

import { useStyle } from 'src/Theme/useStyle';

import useManageCardController from './controller';
import styles from './styles';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { BUTTON_TYPES } from 'src/v2/components/atoms/button/constants';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import { AppStylesV2 } from 'src/AppV2.style';

const ManageCardScreen: React.FC = () => {
    const {
        nickname,
        setNickname,
        isPrimary,
        submitting,
        loading,
        bankCardProps,
        onUpdateNickname,
        onTogglePrimary,
        onDeleteCard,
        handleDeleteConfirm,
        deleteModalRef,
    } = useManageCardController();

    const viewStyle = useStyle(styles);

    const footerContent = useMemo(
        () => (
            <Button
                type={BUTTON_TYPES.NEGATIVE_DARK_STATE}
                label={{ key: 'Delete.Button' }}
                onPress={onDeleteCard}
                disabled={submitting || loading}
                appearance="button_large"
                loading={submitting || loading}
                style={viewStyle.deleteButton}
            />
        ),
        [onDeleteCard, submitting, loading, viewStyle]
    );


    return (
        <>
            <ScreenWithScroll
                headerProps={{
                    closeIndicator: 'POP',
                    headerLabel: { key: 'neoC&P.MMCard.Title1' },
                }}
                footerProps={{
                    children: footerContent,
                }}
            >
                <View style={viewStyle.container}>
                    {/* Bank Card */}
                    <View style={viewStyle.bankCardContainer}>
                        <BankCard {...bankCardProps} />
                    </View>
                    {/* Nickname Field */}
                    <InputField
                        value={nickname}
                        onTextChange={setNickname}
                        placeholder={{ key: "neoC&P.MMCard.Label1" }}
                        disabled={submitting || loading}
                        style={viewStyle.nicknameField}
                        endElement={
                            <Button type={BUTTON_TYPES.ICON_ACTION}

                                onPress={onUpdateNickname}
                                iconName='OutlinedEditPen'
                                loading={submitting}
                            />}
                    />

                    {/* Primary Toggle */}
                    <SwitchButton
                        label={{ key: 'neoC&P.MMCard.Toggle1' }}
                        value={isPrimary}
                        onValueChange={onTogglePrimary}
                        disabled={submitting || loading}
                        switchPosition="end"
                        style={viewStyle.switchButton}
                    />

                </View>
            </ScreenWithScroll>

            {/* Delete Confirmation Modal */}
            <InfoModal
                ref={deleteModalRef}
                isOpen={false}
                onClose={() => { }}
                titleLabel={{ key: 'neoC&P.MMCard.Title2' }}
                messageLabel={{ key: 'neoC&P.MMCard.Des2' }}
                icon={{ name: 'warningIcon', color: AppStylesV2.content_negative, backgroundColor: AppStylesV2.background_light_negative }}
                primaryButton={{ label: { key: 'Delete.Button' }, action: handleDeleteConfirm, type: BUTTON_TYPES.NEGATIVE_DARK_STATE }}
                secondaryButton={{ label: { key: 'Back.Button' }, action: () => { } }}
            />
        </>
    );
};

export default React.memo(ManageCardScreen);

