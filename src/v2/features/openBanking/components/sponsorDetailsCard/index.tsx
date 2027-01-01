import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import type {ConsentData} from '../consentDetailsBody/types';
import {useController} from './controller';
import styles from './styles';

export interface ISponsorDetailsCardProps {
  data: ConsentData;
}

// Hidden unless the consent comes through a sponsor TPP or a fourth party.
const SponsorDetailsCard: React.FC<ISponsorDetailsCardProps> = ({data}) => {
  const viewStyle = useStyle(styles);
  const {isVisible, sponsorTppName, fourthPartyName} = useController(data);

  if (!isVisible) {
    return null;
  }

  return (
    <View style={viewStyle.sponsorDetailsCard}>
      <Title
        textSize="S"
        weight="bold"
        label={{key: 'Sponsor.Header'}}
        style={viewStyle.sponsorDetailsTitle}
      />
      {!!sponsorTppName && (
        <View style={viewStyle.sponsorDetailsRow}>
          <SubTitle textSize="S" label={{key: 'Sponsor.Label1'}} />
          <Title textSize="S" weight="medium" label={sponsorTppName} />
        </View>
      )}
      {!!fourthPartyName && (
        <View style={viewStyle.sponsorDetailsRow}>
          <SubTitle textSize="S" label={{key: 'Sponsor.Label2'}} />
          <Title textSize="S" weight="medium" label={fourthPartyName} />
        </View>
      )}
    </View>
  );
};

export default React.memo(SponsorDetailsCard);
