import React, { useMemo } from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import { useTranslation } from 'react-i18next';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import { useController } from './controller';
import styles from './styles';
import ParticipantsList from './components/ParticipantsList';

const Confirmation = () => {
    const { t } = useTranslation();
    const style = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    const {
        name,
        amount,
        allParticipants,
        participantsCount,
        splitAmounts,
        submitting,
        canConfirm,
        handleConfirm,
        handleEditName,
        handleEditAmount,
        handleEditParticipants,
    } = useController();

    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'SendQatta.Button' },
            onPress: handleConfirm,
            disabled: !canConfirm,
            loading: submitting,
        },
    }), [handleConfirm, canConfirm, submitting]);

    // Amount Details for CardDetails
    const amountDetailsData = useMemo(() => [
        {
            id: 'qatta-name',
            title: { key: 'neopQatta.ConfDets.Label1' },
            subtitle: name,
            onSubtitleLinkPress: handleEditName,
            button: {
                iconName: 'mage_pen',
                onPress: handleEditName,
                id: 'edit-name',
            },
        },
        {
            id: 'requested-amount',
            title: { key: 'neopQatta.ConfDets.Label2' },
            amount: amount,
            currency: 'SAR',
            button: {
                iconName: 'mage_pen',
                onPress: handleEditAmount,
                id: 'edit-amount',
            },
        },
    ], [name, amount, handleEditName, handleEditAmount]);

    const amountDetailsHeader = useMemo(() => ({
        label: { key: 'neopLocal.TeansferConf.Section3' },
    }), []);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'Confirmation.Header' },
                closeIndicator: 'POP',
            }}
            footerProps={footerProps}
            enableKeyboardAvoidance
        >
            <View>
                {/* Amount Details Card */}
                <CardDetails
                    data={amountDetailsData}
                    header={amountDetailsHeader}
                    cellType={CellType.KEY_VAL_CELL_VIEW}
                    style={style.amountCard}
                />

                {/* Participants Section Header */}
                <View>
                    <View style={style.sectionHeader}>
                        <Text
                            label={`${t('neopQatta.Members.Section2') } (${participantsCount + 1})`}
                            textSize="M"
                        />
                        <TouchableOpacity onPress={handleEditParticipants}>
                            <Icon
                                name="pen_outline"
                                width={16}
                                height={16}
                                fill={AppStylesV2.primary}
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Participants List - Read Only */}
                    <ParticipantsList
                        participants={allParticipants}
                        splitMode="equal"
                        splitAmounts={splitAmounts}
                    />
                </View>
            </View>
        </ScreenWithScroll>
    );
};

export default Confirmation;

