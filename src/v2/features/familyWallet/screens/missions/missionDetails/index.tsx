import React, { useMemo } from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Button from 'src/v2/components/atoms/button';
import {ProgressBar} from 'src/components/ProgressBar';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {INFO_MODAL_TYPE} from 'src/v2/components/molecules/sheetSuccessView/constants';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import type {MissionStatus, Participant} from './controller';
import Avatar from 'src/v2/components/atoms/avatar';
import AmountLabel from 'src/v2/components/atoms/amountLabel';

const MissionDetails = () => {
  const {
    isLoading,
    actionLoading,
    deleteLoading,
    missionName,
    missionImage,
    missionRule,
    missionStatus,
    startDate,
    endDate,
    statusText,
    statusLabel,
    progressPercentage,
    rewardAmount,
    isSavingMission,
    savingAmount,
    isNotStarted,
    showProofButton,
    isMarkFailedModalOpen,
    isInsufficientBalanceOpen,
    isRewardSuccessOpen,
    isDeleteModalOpen,
    participants,
    onDeletePress,
    onDeleteConfirm,
    onDeleteCancel,
    onMarkAsFailedPress,
    onMarkAsFailedConfirm,
    onMarkAsFailedCancel,
    onSendReward,
    onCloseInsufficientBalance,
    onAddMoney,
    onCloseRewardSuccess,
    onViewProof,
    onEditPress,
    isOngoing,
    isConcluded,
  } = useController();
  const viewStyle = useStyle(styles);

  const getStatusColor = (status: MissionStatus) => {
    switch (status) {
      case 'NOT_STARTED':
        return viewStyle.statusNotStartedColor;
      case 'ONGOING':
        return viewStyle.statusOngoingColor;
      case 'COMPLETED':
        return viewStyle.statusCompletedColor;
      case 'NOT_ACHIEVED':
        return viewStyle.statusNegativeColor;
      default:
        return viewStyle.statusNotStartedColor;
    }
  };

  const getProgressColors = (status: MissionStatus) => {
    if (status === 'COMPLETED') {
      return {
        fill: viewStyle.progressCompletedFill,
        unfilled: viewStyle.progressCompletedUnfilled,
      };
    }
    if (status === 'NOT_ACHIEVED') {
      return {
        fill: viewStyle.progressNegativeFill,
        unfilled: viewStyle.progressNegativeUnfilled,
      };
    }
    return {
      fill: viewStyle.progressFill,
      unfilled: viewStyle.progressUnfilled,
    };
  };

  const getFooterProps = useMemo(() => {
    if (isLoading) return undefined;

    // NOT_STARTED: Edit + Delete.
    if (isNotStarted) {
      return {
        horizontal: true,
        secondaryButton: {
          label: {key: 'EditMission.Button'},
          onPress: onEditPress,
        },
        primaryButton: {
          label: {key: 'FamilyWallets.DeleteMission.Title'},
          onPress: onDeletePress,
          loading: deleteLoading,
          type: BUTTON_TYPES.NEGATIVE_STATE,
        },
      };
    }

    // Fully wrapped up — reward sent/processing, or concluded without one
    // (rejected/failed/not achieved). Nothing left to action.
    if (isConcluded) {
      return undefined;
    }

    // ONGOING (STARTED): Delete only.
    if (isOngoing) {
      return {
        primaryButton: {
          label: {key: 'FamilyWallets.DeleteMission.Title'},
          onPress: onDeletePress,
          loading: deleteLoading,
          type: BUTTON_TYPES.NEGATIVE_STATE,
        },
      };
    }

    return {
      horizontal: true,
      secondaryButton: {
        label: {key: 'MarkAsIncomplete.Button'},
        onPress: onMarkAsFailedPress,
        loading: actionLoading,
      },
      primaryButton: {
        label: {key: 'SendReward.Button'},
        onPress: onSendReward,
        loading: actionLoading,
      },
    };
  }, [isLoading, isNotStarted, isConcluded, isOngoing, onDeletePress, deleteLoading, onEditPress, onMarkAsFailedPress, actionLoading, onSendReward]);

  const renderParticipant = (participant: Participant) => (
    <View key={participant.id} style={viewStyle.participantRow}>
      <View style={viewStyle.participantInfo}>
        <Avatar text={participant.name} size="small" />
        <View style={viewStyle.participantNameContainer}>
          <Title label={participant.name} textSize="S" numberOfLines={1} />
          <SubTitle
            label={participant.phone}
            textSize="XS"
            color={viewStyle.labelColor}
          />
        </View>
      </View>
      {showProofButton && (
        <Button
          type="text_action"
          appearance="button_small"
          label={{key: 'FamilyWallets.ParentView.ViewProof.status1'}}
          onPress={() => onViewProof(participant.id)}
          disabled={!participant.hasProof}
        />
      )}
    </View>
  );

  const progressColors = getProgressColors(missionStatus);

  return (
    <>
      <ScreenWithScroll
        headerProps={{
          headerLabel: {key: 'FW.MDetails.Header'},
          closeIndicator: 'POP',
        }}
        footerProps={getFooterProps}
        style={viewStyle.container}>
        {/* Mission Header Card */}
        <Card style={viewStyle.card} skeleton={isLoading}>
          {/* Mission Icon + Name */}
          <View style={viewStyle.missionHeader}>
            <>
              <Avatar
                imageName={missionImage}
                size="small"
                sourceType="image"
              />
              <Title
                label={missionName}
                textSize="S"
                numberOfLines={1}
                style={viewStyle.missionTitle}
              />
            </>
          </View>

          {/* Dates */}
          <View style={viewStyle.dateSection}>
            <View style={viewStyle.dateRow}>
              <SubTitle
                label={{key: 'FW.MDetails.Label1'}}
                textSize="XS"
                color={viewStyle.labelColor}
              />

              <SubTitle
                label={startDate}
                textSize="XS"
                color={viewStyle.valueColor}
              />
            </View>
            <View style={viewStyle.dateRow}>
              <SubTitle
                label={{key: 'FW.MDetails.Label2'}}
                textSize="XS"
                color={viewStyle.labelColor}
              />

              <SubTitle
                label={endDate}
                textSize="XS"
                color={viewStyle.valueColor}
              />
            </View>
          </View>

          {/* Status Progress */}
          <View style={viewStyle.statusSection}>
            <View style={viewStyle.statusRow}>
              <SubTitle
                label={statusText}
                textSize="XS"
                color={getStatusColor(missionStatus)}
              />
              <SubTitle
                label={statusLabel}
                textSize="XS"
                color={getStatusColor(missionStatus)}
              />
            </View>

            <ProgressBar
              startColor={progressColors.fill}
              endColor={progressColors.fill}
              unfilledColor={progressColors.unfilled}
              percentage={progressPercentage}
              style={viewStyle.progressBar}
            />
          </View>
        </Card>

        {/* Mission Target / Saving amount */}
        <Card style={viewStyle.card} skeleton={isLoading}>
          <View style={viewStyle.missionTargetSection}>
            <SubTitle
              label={{
                key: isSavingMission
                  ? 'FW.SavingMiss.Label'
                  : 'FW.MDetails.Title1',
              }}
              textSize="XS"
              color={viewStyle.sectionTitleColor}
            />
            {isSavingMission ? (
              <AmountLabel
                amount={savingAmount}
                amountSize="S"
                currencySize="S"
                decimalSize="XS"
              />
            ) : (
              <SubTitle label={missionRule} textSize="S" numberOfLines={0} />
            )}
          </View>
        </Card>

        {/* Rewards */}
        <Card style={viewStyle.card} skeleton={isLoading}>
          <View style={viewStyle.rewardSection}>
            <SubTitle
              label={{key: 'FW.MDetails.Title2'}}
              textSize="XS"
              color={viewStyle.sectionTitleColor}
            />

            <AmountLabel
              amount={rewardAmount}
              amountSize="S"
              currencySize="S"
              decimalSize="XS"
            />
          </View>
        </Card>

        {/* Participants */}
        <Card style={viewStyle.card} skeleton={isLoading}>
          <View style={viewStyle.participantsSection}>
            <SubTitle
              label={{key: 'FamilyWallets.ConfirmaMission.Label7'}}
              textSize="XS"
              color={viewStyle.sectionTitleColor}
            />
            {participants.map(renderParticipant)}
          </View>
        </Card>
      </ScreenWithScroll>

      {/* Mark as Not Achieved Modal */}
      <InfoModal
        isOpen={isMarkFailedModalOpen}
        onClose={onMarkAsFailedCancel}
        modalType={INFO_MODAL_TYPE.DEFAULT}
        titleLabel={{key: 'FW.MIncomplete.Title'}}
        messageLabel={{key: 'FW.MIncomplete.Des'}}
        icon={{name: 'squareWarning_revamp'}}
        sheetSize="S"
        secondaryButton={{
          label: {key: 'NoThanks.Button'},
          action: onMarkAsFailedCancel,
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
        }}
        primaryButton={{
          label: {key: 'MarkAsIncomplete.Button'},
          action: onMarkAsFailedConfirm,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
          loading: actionLoading,
        }}
      />

      {/* Insufficient Balance Modal */}
      <InfoModal
        isOpen={isInsufficientBalanceOpen}
        onClose={onCloseInsufficientBalance}
        modalType={INFO_MODAL_TYPE.DEFAULT}
        titleLabel={{key: 'FW.RewardIn.Title'}}
        messageLabel={{key: 'Cards.NoBalance.Description1'}}
        icon={{name: 'InsufficientBalanceV4'}}
        sheetSize="S"
        secondaryButton={{
          label: {key: 'NoThanks.Button'},
          action: onCloseInsufficientBalance,
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
        }}
        primaryButton={{
          label: {key: 'AddMoney.Button'},
          action: onAddMoney,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
        }}
      />

      {/* Reward Sent Success Modal */}
      <InfoModal
        isOpen={isRewardSuccessOpen}
        onClose={onCloseRewardSuccess}
        modalType={INFO_MODAL_TYPE.SUCCESS}
        titleLabel={{key: 'SuccessMsg.Title'}}
        messageLabel={{key: 'SuccessMsg.FWRewardSent'}}
        icon={{name: 'check_circle_revamp'}}
        sheetSize="S"
        primaryButton={{
          label: {key: 'SuccessMsg.Done'},
          action: onCloseRewardSuccess,
          type: BUTTON_TYPES.PRIMARY_DEFAULT,
        }}
      />

      {/* Delete Mission Modal */}
      <InfoModal
        isOpen={isDeleteModalOpen}
        onClose={onDeleteCancel}
        modalType={INFO_MODAL_TYPE.ERROR}
        titleLabel={{key: 'FamilyWallets.DeleteMission.Title'}}
        messageLabel={{key: 'FamilyWallets.DeleteMission.Description'}}
        icon={{name: 'trash'}}
        sheetSize="S"
        secondaryButton={{
          label: {key: 'FamilyWallets.DeleteMission.SecondaryButton'},
          action: onDeleteCancel,
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
        }}
        primaryButton={{
          label: {key: 'FamilyWallets.DeleteMission.PrimaryButton'},
          action: onDeleteConfirm,
          type: BUTTON_TYPES.NEGATIVE_STATE,
          loading: deleteLoading,
        }}
      />
    </>
  );
};

export default React.memo(MissionDetails);
