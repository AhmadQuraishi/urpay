import React, { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { formatDateSlash } from 'src/util/dateUtil';
import { useTranslation } from 'react-i18next';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import Avatar from 'src/v2/components/atoms/avatar';
import Loader from 'src/v2/components/atoms/loader';
import Button from 'src/v2/components/atoms/button';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Icon from 'src/v2/components/atoms/media/icon';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import ProofSection from './components/ProofSection';
import useMissionDetailsController from './useController';
import styles from './styles';

const MissionDetails: React.FC = () => {
    const { AppStylesV2 } = useTheme();
    const viewStyle = useStyle(styles);

    const {
        missionDetails,
        loading,
        missionTypesLoading,
        fetchMissionById,
        goBack,
        getThemeUrl,
        getProgress,
        getStatusBucket,
        getDaysLeft,
        getStatusLabel,
        navigateToRewardDetails,
        // Action card
        markMissionAsDone,
        askForReward,
        actionLoading,
        reminderSent,
        // Proof of achievement
        showProofSection,
        hasProof,
        proofLoading,
        proofContent,
        pickerVisible,
        setPickerVisible,
        proofReviewVisible,
        setProofReviewVisible,
        onProofPress,
        deleteProof,
        retakeProof,
        openCamera,
        openGallery,
    } = useMissionDetailsController();

    useEffect(() => {
        fetchMissionById();
    }, [fetchMissionById]);

    const mission = missionDetails?.familyMission;

    const themeUrl = useMemo(
        () => (mission ? getThemeUrl(mission) : undefined),
        [mission, getThemeUrl],
    );

    const progress = useMemo(
        () => (mission ? getProgress(mission) : 0),
        [mission, getProgress],
    );

    const statusBucket = mission ? getStatusBucket(mission) : 'NOT_STARTED';

    const statusColor = {
        NOT_STARTED: AppStylesV2.content_paragraph,
        ONGOING: AppStylesV2.content_action,
        COMPLETED: AppStylesV2.content_positive,
        NOT_ACHIEVED: AppStylesV2.content_negative,
    }[statusBucket];

    const daysLeft = useMemo(
        () => (mission ? getDaysLeft(mission) : 0),
        [mission, getDaysLeft],
    );

    const startFormatted = mission
        ? formatDateSlash(mission.startDate)
        : '';
    const endFormatted = mission
        ? formatDateSlash(mission.endDate)
        : '';

    if (loading || missionTypesLoading || !mission) {
        return <Loader />;
    }

    const statusHint = (() => {
        switch (mission.missionStatus) {
            case 'ACHIEVED':
                return {
                    key: 'neopFamilyWallet.MissionDets.Hint3',
                    icon: 'topupInfo#revamp',
                    color: AppStylesV2.content_action,
                    bg: AppStylesV2.background_light_accent,
                };
            case 'REWARDED':
                return {
                    key: 'neopFamilyWallet.MissionDets.Hint4',
                    icon: 'checkMark',
                    color: AppStylesV2.content_positive,
                    bg: AppStylesV2.background_light_positive,
                };
            case 'REJECTED':
                return {
                    key: 'neopFamilyWallet.MissionDets.Hint5',
                    icon: 'topupInfo#revamp',
                    color: AppStylesV2.content_negative,
                    bg: AppStylesV2.background_light_negative,
                };
            case 'NOT_ACHIEVED':
                return {
                    key: 'neopFamilyWallet.MissionDets.Hint6',
                    icon: 'topupInfo#revamp',
                    color: AppStylesV2.content_warning,
                    bg: AppStylesV2.background_light_warning,
                };
            default:
                return null;
        }
    })();

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: { key: 'FW.KidMDetails.Header' },
                closeIndicator: 'POP',
            }}
            onRefresh={fetchMissionById}>
            {/* Status Hint Banner */}
            {statusHint && (
                <>
                    <View
                        style={[
                            viewStyle.hintBanner,
                            { backgroundColor: statusHint.bg },
                        ]}>
                        <Icon
                            name={statusHint.icon}
                            width={20}
                            height={20}
                            fill={statusHint.color}
                            style={viewStyle.hintIcon}
                        />
                        <Text
                            label={{ key: statusHint.key }}
                            textSize="S"
                            color={statusHint.color}
                            style={viewStyle.hintText}
                        />
                    </View>
                    <PageSpace />
                </>
            )}
            {/* Mission Info Card */}
            <Card style={viewStyle.section}>
                <View style={viewStyle.missionHeader}>
                    <Avatar
                        imageName={themeUrl ?? undefined}
                        iconName={themeUrl ? undefined : 'MissionEmpty'}
                        size="small"
                    />
                    <View style={viewStyle.missionNameContainer}>
                        <Text
                            label={mission.missionName ?? ''}
                            textSize="M"
                            weight="bold"
                            numberOfLines={2}
                        />
                    </View>
                </View>

                {/* Dates */}
                <View style={viewStyle.dateRow}>
                    <Text
                        label={{ key: 'neopFamilyWallet.MissionDets.StartDate' }}
                        textSize="XS"
                        color={AppStylesV2.content_paragraph}
                    />
                    <Text label={startFormatted} textSize="XS" weight="bold" />
                </View>
                <View style={viewStyle.dateRow}>
                    <Text
                        label={{ key: 'neopFamilyWallet.MissionDets.EndDate' }}
                        textSize="XS"
                        color={AppStylesV2.content_paragraph}
                    />
                    <Text label={endFormatted} textSize="XS" weight="bold" />
                </View>

                {/* Progress */}
                <View style={viewStyle.progressTrack}>
                    <View
                        style={[
                            viewStyle.progressFill,
                            { width: `${progress * 100}%`, backgroundColor: statusColor },
                        ]}
                    />
                </View>
                <View style={viewStyle.progressInfoRow}>
                    <Text
                        label={{
                            key: 'neopFamilyWallet.MissionDets.Hint1',
                            interpolationMap: { value: daysLeft },
                        }}
                        textSize="XXS"
                        color={AppStylesV2.content_paragraph}
                    />
                    <Text
                        label={{ key: getStatusLabel(mission.missionStatus) }}
                        textSize="XXS"
                        color={statusColor}
                    />
                </View>
            </Card>

            <PageSpace />

            {/* Mission Target / Rule */}
            <Card style={viewStyle.section}>
                <Text
                    label={{ key: 'neopFamilyWallet.MissionDets.Section1' }}
                    textSize="XS"

                    style={viewStyle.sectionTitle}
                />
                {mission.missionType === 'SAVING' ? (
                    <Text
                        label={{ key: 'neopFamilyWallet.MissionDets.SavingAmount', interpolationMap: { value: mission.savingAmount ?? 0 } } }
                        textSize="M"
                    />
                ) : (
                    <Text
                        label={mission.missionRule ?? ''}
                        textSize="S"
                        numberOfLines={0}
                    />
                )}
            </Card>

            <PageSpace />

            {/* Rewards */}
            <Card style={viewStyle.section} onPress={navigateToRewardDetails}>
                <Text
                    label={{ key: 'neopFamilyWallet.MissionDets.Section2' }}
                    textSize="XS"

                    style={viewStyle.sectionTitle}
                />
                <View style={viewStyle.rewardRow}>
                 <Avatar
                        iconName="missionGiftBox"
                        size="small"
                    />
                    {mission.rewardAmount ? (
                        <AmountLabel
                            amount={mission.rewardAmount}
                            amountSize="M"
                            currencySize="XS"
                            decimalSize="XS"
                        />
                    ) : (
                        <Text
                            label={mission.missionRule ?? ''}
                            textSize="M"
                            weight="bold"
                        />
                    )}
                </View>
            </Card>
            {showProofSection && (
                <>
                    <PageSpace />
                    <ProofSection
                        hasProof={hasProof}
                        proofLoading={proofLoading}
                        proofContent={proofContent}
                        pickerVisible={pickerVisible}
                        proofReviewVisible={proofReviewVisible}
                        onProofPress={onProofPress}
                        onDelete={deleteProof}
                        onRetake={retakeProof}
                        onCamera={openCamera}
                        onGallery={openGallery}
                        setPickerVisible={setPickerVisible}
                        setProofReviewVisible={setProofReviewVisible}
                    />
                </>
            )}

            {/* Action Card - Finish or Send Reminder */}
            {mission.missionStatus === 'STARTED' &&
                mission.missionType !== 'SAVING' && (
                    <>
                        <PageSpace />
                        <Card style={viewStyle.actionCard}>

                            <Text
                                label={{ key: 'neopFamilyWallet.MissionDets.Title' }}
                                textSize="L"
                                weight="bold"
                                color={AppStylesV2.primary}
                                style={viewStyle.actionTitle}
                            />
                            <Text
                                label={{ key: 'neopFamilyWallet.MissionDets.Description' }}
                                textSize="S"
                                color={AppStylesV2.content_paragraph}
                                style={viewStyle.actionDesc}
                            />
                            <Button
                                type="primary_default"
                                appearance="button_large"
                                label={{ key: 'Finish.Button' }}
                                onPress={markMissionAsDone}
                                loading={actionLoading}
                                style={viewStyle.actionButton}
                            />
                        </Card>
                    </>
                )}

            {mission.missionStatus === 'ACHIEVED' && (
                <>
                    <PageSpace />
                    <Card style={viewStyle.actionCard}>

                        <Text
                            label={{ key: 'neopFamilyWallet.MissionDets.Title2' }}
                            textSize="L"
                            weight="bold"
                            color={AppStylesV2.primary}

                            style={viewStyle.actionTitle}
                        />
                        <Text
                            label={{ key: 'neopFamilyWallet.MissionDets.Description2' }}
                            textSize="S"
                            color={AppStylesV2.content_paragraph}
                            style={viewStyle.actionDesc}
                        />
                        <Button
                            type="primary_default"
                            appearance="button_large"
                            label={{ key: 'SendReminder.Button' }}
                            onPress={askForReward}
                            loading={actionLoading}
                            disabled={reminderSent}
                            style={viewStyle.actionButton}
                        />
                    </Card>
                </>
            )}


        </ScreenWithScroll>
    );
};

export default MissionDetails;
