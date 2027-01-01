import React, {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {getDateProgress, getDaysLeft, formatDateSlash} from 'src/util/dateUtil';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import Avatar from 'src/v2/components/atoms/avatar';
import type {FamilyMission} from 'src/api/family.types';
import type {FamilyMissionType} from 'src/hooks/useFamilyMissionTypes';
import styles from './styles';
import View from 'src/v2/components/atoms/view';

interface MissionCardProps {
  mission: FamilyMission;
  missionTypes: FamilyMissionType[];
  onPress: (mission: FamilyMission) => void;
}

type StatusBucket = 'NOT_STARTED' | 'ONGOING' | 'COMPLETED' | 'NOT_ACHIEVED';

const COMPLETED_STATUSES = ['ACHIEVED', 'REWARDED', 'REWARD_INITIATED'];
const NOT_ACHIEVED_STATUSES = ['REJECTED', 'NOT_ACHIEVED', 'REWARD_FAILED'];

const getStatusBucket = (
  missionStatus?: string,
  missionStatusCategory?: string,
): StatusBucket => {
  if (!missionStatus || missionStatus === 'NOT_STARTED') return 'NOT_STARTED';
  if (NOT_ACHIEVED_STATUSES.includes(missionStatus)) return 'NOT_ACHIEVED';
  if (COMPLETED_STATUSES.includes(missionStatus)) return 'COMPLETED';
  if (missionStatusCategory === 'CLOSED') return 'NOT_ACHIEVED';
  return 'ONGOING';
};

const MissionCard: React.FC<MissionCardProps> = ({
  mission,
  missionTypes,
  onPress,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const {t} = useTranslation();

  const missionType = useMemo(
    () =>
      missionTypes.find(
        ({key}) => key?.toUpperCase() === mission?.missionType?.toUpperCase(),
      ),
    [missionTypes, mission?.missionType],
  );

  const themeUrl = useMemo(() => {
    const theme = missionType?.themes.find(
      (v) => v.id === mission?.missionIconId,
    );
    return theme?.url ?? missionType?.themes[0]?.url;
  }, [missionType, mission?.missionIconId]);

  const statusBucket = getStatusBucket(
    mission.missionStatus,
    mission.missionStatusCategory,
  );
  const isConcluded =
    statusBucket === 'COMPLETED' || statusBucket === 'NOT_ACHIEVED';

  const progress = useMemo(
    () =>
      isConcluded ? 1 : getDateProgress(mission.startDate, mission.endDate),
    [isConcluded, mission.startDate, mission.endDate],
  );

  const progressFillColor = {
    NOT_STARTED: viewStyle.progressFillOngoing,
    ONGOING: viewStyle.progressFillOngoing,
    COMPLETED: viewStyle.progressFillCompleted,
    NOT_ACHIEVED: viewStyle.progressFillNegative,
  }[statusBucket];

  const statusColor = {
    NOT_STARTED: viewStyle.statusNotStartedColor,
    ONGOING: viewStyle.statusOngoingColor,
    COMPLETED: viewStyle.statusCompletedColor,
    NOT_ACHIEVED: viewStyle.statusNegativeColor,
  }[statusBucket];

  const startFormatted = formatDateSlash(mission.startDate);
  const endFormatted = formatDateSlash(mission.endDate);

  const isNotStarted = statusBucket === 'NOT_STARTED';

  const daysLeft = useMemo(
    () => getDaysLeft(mission.endDate),
    [mission.endDate],
  );

  const statusLabel = useMemo(() => {
    const map: Record<string, string> = {
      NOT_STARTED: 'NotStarted.Status',
      STARTED: 'Ongoing.Status',
      ACHIEVED: 'Completed.Status',
      REWARDED: 'Rewarded.Status',
      REWARD_INITIATED: 'Rewarded.Status',
      REJECTED: 'NotAchieved.Status',
      NOT_ACHIEVED: 'NotAchieved.Status',
      REWARD_FAILED: 'NotAchieved.Status',
    };
    return map[mission.missionStatus] ?? '';
  }, [mission.missionStatus]);

  if (!missionType) return null;

  return (
    <Card onPress={() => onPress(mission)} style={viewStyle.container}>
      <View style={viewStyle.topRow}>
        <View style={viewStyle.titleRow}>
          <Avatar
            imageName={themeUrl ?  themeUrl : undefined}
            iconName={themeUrl ? undefined : 'MissionEmpty'}
            size="small"
          />
          <View style={viewStyle.textContent}>
            <Text
              label={mission.missionName ?? ''}
              textSize="M"
              weight="bold"
              numberOfLines={1}
            />
          </View>
        </View>
      </View>

      <View style={viewStyle.dateRow}>
        <Text
          label={{key:'neopFamilyWallet.NewMission.Label1'}}
          textSize="XS"
          color={AppStylesV2.content_action}
        />
        <Text label={startFormatted} textSize="XS" weight="bold" />
      </View>
      <View style={viewStyle.dateRow}>
        <Text
          label={{key:'neopFamilyWallet.NewMission.Label2'}}
          textSize="XS"
          color={AppStylesV2.content_action}
        />
        <Text label={endFormatted} textSize="XS" weight="bold" />
      </View>

      <View style={viewStyle.progressContainer}>
        <View style={viewStyle.progressTrack}>
          <View
            style={[
              viewStyle.progressFill,
              {width: `${progress * 100}%`, backgroundColor: progressFillColor},
            ]}
          />
        </View>
        <View style={viewStyle.progressInfoRow}>
          {isNotStarted ? (
            <Text
              label={`${t('StartsOn.Label')} ${startFormatted}`}
              textSize="XXS"
              color={AppStylesV2.content_paragraph}
            />
          ) : (
            <Text
              label={{
                key: 'DaysLeft.Label',
                interpolationMap: {count: daysLeft},
              }}
              textSize="XXS"
              color={AppStylesV2.content_paragraph}
            />
          )}
          <Text label={t(statusLabel)} textSize="XXS" color={statusColor} />
        </View>
      </View>
    </Card>
  );
};

export default React.memo(MissionCard);
