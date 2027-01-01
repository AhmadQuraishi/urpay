import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';

const AddMissionDetails = () => {
  const {detailRows, memberRows, onConfirm, isEditing, isLoading} = useController();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'FamilyWallets.ConfirmaMission.Title'},
        subTitleLabel: {key: 'FamilyWallets.ConfirmaMission.Description'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {
            key: isEditing
              ? 'Update.Button'
              : 'FamilyWallets.ConfirmaMission.Button',
          },
          onPress: onConfirm,
          loading: isLoading,
        },
      }}
      style={viewStyle.container}>
      <CardDetails
        header={{label: {key: 'FamilyWallets.MissDetails1.Title'}}}
        cellType="keyValCellView"
        data={detailRows}
      />

      {memberRows.length > 0 && (
        <CardDetails
          header={{label: {key: 'FamilyWallets.ConfirmaMission.Label7'}}}
          data={memberRows}
        />
      )}
    </ScreenWithScroll>
  );
};

export default React.memo(AddMissionDetails);