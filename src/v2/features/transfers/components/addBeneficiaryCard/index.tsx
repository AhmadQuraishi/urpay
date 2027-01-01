import React from 'react';
import {AppStylesV2} from 'src/AppV2.style';
import CellView from 'src/v2/components/molecules/cellView';

interface IAddBeneficiaryCardProps {
  onPress: () => any;
}

const AddBeneficiaryCard: React.FC<IAddBeneficiaryCardProps> = ({onPress}) => {
  return (
    <CellView
      avatar={{
        iconName: 'userAdd',
        size: 'medium',
        iconStyle: {
          width: 24,
          height: 24,
          tintColor: AppStylesV2.background_dark,
        },
        backgroundColor: AppStylesV2.button_secondary,
      }}
      onPress={onPress}
      title={'Add new local beneficiary'}
      subtitle={'Add a new local beneficiary with a few steps.'}
      id="add-beneficiary-card"
    />
  );
};

export default React.memo(AddBeneficiaryCard);
