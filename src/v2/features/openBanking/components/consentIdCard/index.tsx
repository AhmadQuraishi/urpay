import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Button from 'src/v2/components/atoms/button';
import DetailsCard from '../detailsCard';
import type {ConsentData} from '../consentDetailsBody/types';
import {useController} from './controller';
import styles from './styles';

export interface IConsentIdCardProps {
  data: ConsentData;
  defaultExpanded: boolean;
}

const ConsentIdCard: React.FC<IConsentIdCardProps> = ({
  data,
  defaultExpanded,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const {maskedConsentId, showCopyButton, onCopyConsentId} =
    useController(data);

  return (
    <DetailsCard
      title={{key: 'DataSharing.Label1'}}
      chevronColor={AppStylesV2.button_action}
      defaultExpanded={defaultExpanded}>
      <View style={viewStyle.consentIdRow}>
        <SubTitle
          textSize="S"
          label={maskedConsentId}
          style={viewStyle.consentIdText}
        />
        {showCopyButton && (
          <Button
            type="icon_action"
            appearance="button_small"
            iconName="CopyOutlineTransaction"
            iconFill={AppStylesV2.button_action}
            onPress={onCopyConsentId}
          />
        )}
      </View>
    </DetailsCard>
  );
};

export default React.memo(ConsentIdCard);
