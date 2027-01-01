import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import SubTitle from 'src/v2/components/atoms/subTitle';
import DetailsCard from '../detailsCard';
import type {ConsentData} from '../consentDetailsBody/types';
import {useController} from './controller';
import styles from './styles';

export interface IPurposeCardProps {
  data: ConsentData;
  defaultExpanded: boolean;
}

const PurposeCard: React.FC<IPurposeCardProps> = ({data, defaultExpanded}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const {purposeLabel} = useController(data);

  return (
    <DetailsCard
      title={{key: 'DataSharing.Section'}}
      chevronColor={AppStylesV2.button_action}
      defaultExpanded={defaultExpanded}>
      <View style={viewStyle.purposeContainer}>
        <SubTitle textSize="S" label={purposeLabel} />
      </View>
    </DetailsCard>
  );
};

export default React.memo(PurposeCard);
