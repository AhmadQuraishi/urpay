import React from 'react';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import useController from './useController';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import { TBeneficiary } from '../../features/beneficiaries/util/constant';

interface IFrequentBeneficiaryItemProps {
  item: any;
  activeFilter?: TBeneficiary | undefined;
}

const FrequentBeneficiaryItem: React.FC<IFrequentBeneficiaryItemProps> = ({
  item,
  activeFilter,
}) => {
  const {fullName, badgeIconName, subtitle, handlePress} = useController({
    item,
    activeFilter
  });
  const viewStyle = useStyle(styles);

  return (
    <VerticalCellView
      title={fullName}
      textSize="XXS"
      subtitle={subtitle}
      numberOfLines={1}
      text={fullName}
      badgeCountryCode={item.countryCode}
      badgeIconName={badgeIconName}
      size="medium"
      onPress={handlePress}
      containerStyle={viewStyle.cardContainer}
    />
  );
};

export default React.memo(FrequentBeneficiaryItem);
