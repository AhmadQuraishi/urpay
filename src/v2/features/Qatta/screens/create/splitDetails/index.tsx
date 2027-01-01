import React, { useMemo } from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import { useTranslation } from 'react-i18next';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import Avatar from 'src/v2/components/atoms/avatar';
import Card from 'src/v2/components/atoms/card';
import { useController } from './controller';
import styles from './styles';
import { useQattaIcons } from '../../../hooks/useQattaIcons';
import ParticipantsList from '../confirmation/components/ParticipantsList';
import ChipsFilterGroup from 'src/v2/components/molecules/chipsFilterGroup';

const SplitDetails = () => {
    const { t } = useTranslation();
    const style = useStyle(styles);
    const { AppStylesV2 } = useTheme();
    const { qattaIcons } = useQattaIcons();
    const {
        selectedIcon,
        name,
        allParticipants,
        participantsCount,
        splitMode,
        splitAmounts,
        canProceed,
        isAmountExceeding,
        isAmountRemaining,
        amountDifference,
        toggleSplitMode,
        updateParticipantAmount,
        handleEditIcon,
        handleEditParticipants,
        handleEditName,
        handleNext,
    } = useController();

    const iconSvg = useMemo(() => {
        return qattaIcons?.individual?.[selectedIcon] || '';
    }, [qattaIcons, selectedIcon]);



    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'General.Next' },
            onPress: handleNext,
            disabled: !canProceed,
        },
    }), [handleNext, canProceed]);

    const headerProps = useMemo(() => ({
        headerLabel:  name ,
        closeIndicator: 'POP' as const,
        rightButton: {
            iconName: 'mage_pen',
            onPress: handleEditParticipants,
        },
    }), [handleEditParticipants]);

    return (
        <ScreenWithScroll
            headerProps={headerProps}
            footerProps={footerProps}
            enableKeyboardAvoidance
        >
            <View style={style.container}>
                {/* Icon with Edit Button */}
                <View style={style.iconContainer}>
                    {iconSvg ? (
                        <Avatar
                            svgXml={iconSvg}
                            size="large"
                            backgroundColor={AppStylesV2.button_secondary}
                            stroke={AppStylesV2.primary}
                        />
                    ) : (
                        <Icon
                            name={selectedIcon}
                            width={40}
                            height={40}
                            fill={AppStylesV2.background_light}
                        />
                    )}
                    <TouchableOpacity
                        style={style.editButton}
                        onPress={handleEditIcon}
                    >
                        <Icon
                            name="Edit"
                            width={16}
                            height={16}
                            fill={AppStylesV2.background_default}
                        />
                    </TouchableOpacity>
                </View>

                {/* Qatta Name Card */}
                <Card style={style.nameCard}>
                    <View>
                        <Text
                            label={{ key: 'neopQatta.ConfDets.Label1' }}
                            textSize="XS"
                            color={AppStylesV2.content_paragraph}
                        />
                        <Text
                            label={name}
                            textSize="M"
                        />
                    </View>
                    <TouchableOpacity onPress={handleEditName}>
                        <Icon
                            name="pen_outline"
                            width={16}
                            height={16}
                            fill={AppStylesV2.primary}
                        />
                    </TouchableOpacity>
                </Card>

                {/* Equal/Custom Chips */}
                <ChipsFilterGroup
                    chipsList={[
                        {
                            label: { key: 'QattaN.QattaSplit.Tab1' },
                            value: 'equal',
                        },
                        {
                            label: { key: 'QattaN.QattaSplit.Tab2' },
                            value: 'custom',
                        },
                    ]}
                    layout="wrap"
                    initialSelected={splitMode === 'equal' ? 0 : 1}
                    allowMultipleSelection={false}
                    onSelectionChange={(indexes, values) => {
                        toggleSplitMode(values[0] as 'equal' | 'custom');
                    }}
                    style={style.chipsContainer}
                />

                {/* Error Messages */}
                {(isAmountExceeding || isAmountRemaining) && (
                    <View style={style.errorContainer}>
                        <Icon name="topupInfo#revamp" width={16} height={16} fill={AppStylesV2.content_negative} />
                        <Text
                            label={isAmountExceeding
                                ? `${t('QattaN.QattaSplit.ErrorHint1')} ${amountDifference} ${t('general.sar')}`
                                : `${t('QattaN.QattaSplit.ErrorHint2')} ${amountDifference} ${t('general.sar')}`
                            }
                            textSize="S"
                            color={AppStylesV2.content_negative}
                        />
                    </View>
                )}

                {/* Participants Section Header */}
                <View style={style.sectionHeader}>
                    <Text
                        label={{ key: 'neopQatta.Members.Section2' }}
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

                {/* Participants List */}
                <ParticipantsList
                    participants={allParticipants}
                    splitMode={splitMode}
                    splitAmounts={splitAmounts}
                    onAmountChange={updateParticipantAmount}
                />
            </View>
        </ScreenWithScroll>
    );
};

export default SplitDetails;
