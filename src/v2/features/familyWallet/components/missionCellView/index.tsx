import React from 'react';
import moment from 'moment';
import {ProgressBar} from 'src/components/ProgressBar';
import {useStyle} from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import SubTitle from 'src/v2/components/atoms/subTitle';
import View from 'src/v2/components/atoms/view';
import CellView from 'src/v2/components/molecules/cellView';
import styles from './styles';
import { dateFormatter } from 'urpay/utils/dateUtil';

interface IMissionCellViewProps {
  image: string;
  id: string;
  title: string;
  amount: number;
  startDate: string;
  endDate: string;
}

// Updated progressBarHandle function
const progressBarHandle = (
  start: moment.MomentInput,
  end: moment.MomentInput
): string => {
  const startDate = moment(start);
  const endDate = moment(end).add(1, 'd');
  const percentage = Math.round(
    ((moment().valueOf() - startDate.valueOf()) /
      (endDate.valueOf() - startDate.valueOf())) *
      100
  );
  return `${Math.min(Math.max(percentage, 0), 100)}%`;
};

const MissionCellView: React.FC<IMissionCellViewProps> = ({
  amount,
  endDate,
  startDate,
  title,
  id,
  image,
}) => {
  const viewStyles = useStyle(styles);
  return (
    <Card style={viewStyles.container}>
      <CellView
        id={id}
        avatar={{
          imageName: image,
          size: 'small',
          sourceType: 'image',
        }}
        title={title}
        amount={amount}
        amountColor={viewStyles.amountColor}
        contentStyle={viewStyles.cellViewContent}
      />
      <ProgressBar
        startColor={viewStyles.startColor}
        endColor={viewStyles.endColor}
        unfilledColor={viewStyles.unfilledColor}
        percentage={progressBarHandle(startDate, endDate)}
        style={viewStyles.progressBar}
      />
      <View style={viewStyles.dateContainer}>
        <SubTitle
          label={dateFormatter(startDate, false)}
          textSize="XS"
        />
        <SubTitle label={dateFormatter(endDate, false)} textSize="XS" />
      </View>
    </Card>
  );
};

export default React.memo(MissionCellView);
