import React from 'react';
import moment from 'moment';
import {ProgressBar} from 'src/components/ProgressBar';
import {useStyle} from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Title from 'src/v2/components/atoms/title';
import View from 'src/v2/components/atoms/view';
import styles from './styles';
import Avatar from 'src/v2/components/atoms/avatar';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {dateFormatter} from 'urpay/utils/dateUtil';

interface IMissionCardProps {
  image: string;
  title: string;
  rewardAmount: number;
  startDate: string;
  endDate: string;
  name?: string;
  missionStatus?: string;
  missionStatusCategory?: string;
  onPress?: () => void;
}

const COMPLETED_STATUSES = ['ACHIEVED', 'REWARDED', 'REWARD_INITIATED'];
const NOT_ACHIEVED_STATUSES = ['REJECTED', 'NOT_ACHIEVED', 'REWARD_FAILED'];

type StatusBucket = 'NOT_STARTED' | 'ONGOING' | 'COMPLETED' | 'NOT_ACHIEVED';

const getStatusBucket = (
  missionStatus?: string,
  missionStatusCategory?: string
): StatusBucket => {
  if (!missionStatus || missionStatus === 'NOT_STARTED') return 'NOT_STARTED';
  if (NOT_ACHIEVED_STATUSES.includes(missionStatus)) return 'NOT_ACHIEVED';
  if (COMPLETED_STATUSES.includes(missionStatus)) return 'COMPLETED';
  // a mission closed by the backend without landing on a known completed
  // status (e.g. still STARTED) didn't get achieved in time — treat it as
  // not achieved instead of leaving it on a stale date-based progress bar
  if (missionStatusCategory === 'CLOSED') return 'NOT_ACHIEVED';
  return 'ONGOING';
};

const STATUS_LABEL_KEYS: Record<StatusBucket, string> = {
  NOT_STARTED: 'FW.MDetails.Label4',
  ONGOING: 'FW.MDetails1.Label2',
  COMPLETED: 'FW.MDetails2.Label2',
  NOT_ACHIEVED: 'FW.MissionD.Label',
};

const getProgress = (
  start: moment.MomentInput,
  end: moment.MomentInput
): string => {
  const startDate = moment(start);
  const endDate = moment(end).add(1, 'd');
  const total = endDate.valueOf() - startDate.valueOf();
  if (total <= 0) return '0%';
  const elapsed = moment().valueOf() - startDate.valueOf();
  const percentage = Math.round((elapsed / total) * 100);
  return `${Math.min(Math.max(percentage, 0), 100)}%`;
};

const MissionCard: React.FC<IMissionCardProps> = ({
  image,
  title,
  rewardAmount,
  startDate,
  endDate,
  name,
  missionStatus,
  missionStatusCategory,
  onPress,
}) => {
  const viewStyles = useStyle(styles);
  const statusBucket = getStatusBucket(missionStatus, missionStatusCategory);
  const isConcluded =
    statusBucket === 'COMPLETED' || statusBucket === 'NOT_ACHIEVED';
  const progressPercentage = isConcluded
    ? '100%'
    : getProgress(startDate, endDate);
  const progressFillColor = {
    NOT_STARTED: viewStyles.progressFill,
    ONGOING: viewStyles.progressFill,
    COMPLETED: viewStyles.progressCompletedFill,
    NOT_ACHIEVED: viewStyles.progressNegativeFill,
  }[statusBucket];
  const progressUnfilledColor = {
    NOT_STARTED: viewStyles.progressUnfilled,
    ONGOING: viewStyles.progressUnfilled,
    COMPLETED: viewStyles.progressCompletedUnfilled,
    NOT_ACHIEVED: viewStyles.progressNegativeUnfilled,
  }[statusBucket];
  const statusColor = {
    NOT_STARTED: viewStyles.statusNotStartedColor,
    ONGOING: viewStyles.statusOngoingColor,
    COMPLETED: viewStyles.statusCompletedColor,
    NOT_ACHIEVED: viewStyles.statusNegativeColor,
  }[statusBucket];
  return (
    <Card style={viewStyles.container} onPress={onPress}>
      <View style={viewStyles.header}>
        <>
          <Avatar imageName={image} size="small" sourceType="image" />
          <Title
            label={title}
            textSize="S"
            numberOfLines={1}
            style={viewStyles.title}
          />
        </>
        {name && <Avatar text={name} size="small" />}
      </View>

      <SubTitle
        label={{key: 'neopFamilyWallet.KidMDetails.Section2'}}
        textSize="XS"
        color={viewStyles.rewardLabelColor}
        style={viewStyles.rewardLabel}
      />

      <View style={viewStyles.statusRow}>
        <SubTitle
          label={{key: STATUS_LABEL_KEYS[statusBucket]}}
          textSize="XS"
          color={statusColor}
        />
        <AmountLabel
          amount={rewardAmount}
          amountSize="S"
          currencySize="S"
          decimalSize="XS"
        />
      </View>

      <ProgressBar
        startColor={progressFillColor}
        endColor={progressFillColor}
        unfilledColor={progressUnfilledColor}
        percentage={progressPercentage}
        style={viewStyles.progressBar}
      />

      <View style={viewStyles.dateContainer}>
        <SubTitle
          label={dateFormatter(startDate, false)}
          textSize="XS"
          color={viewStyles.dateColor}
        />
        <SubTitle
          label={dateFormatter(endDate, false)}
          textSize="XS"
          color={viewStyles.dateColor}
        />
      </View>
    </Card>
  );
};

export default React.memo(MissionCard);
