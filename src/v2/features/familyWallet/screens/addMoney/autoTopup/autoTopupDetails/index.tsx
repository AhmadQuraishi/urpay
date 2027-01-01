import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import useController from './controller';
import styles from './styles';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';

const AutoTopUpDetails = () => {
  const {
    moveToValidation,
    isLoading,
    topupDetailsList,
    kidMobile,
    name,
    amount,
  } = useController();
  const viewStyle = useStyle(styles);
  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {
          key: 'FamilyW.Confirmation.Header',
        },
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {
            key: 'general.confirm',
          },
          onPress: moveToValidation,
          loading: isLoading,
        },
      }}
      style={viewStyle.container}>
      <CardDetails
        header={{
          label: {
            key: 'FamilyW.AtoConfirmation.Title1',
          },
        }}
        cellType="keyValCellView"
        data={[
          {
            id: 'amount',
            title: {
              key: 'FamilyW.Edit.Label1',
            },
            amount: amount,
            button: {
              id: 'edit',
              iconName: 'pen',
              appearance: 'button_small',
            },
          },
        ]}
      />

      <CardDetails
        header={{
          label: {
            key: 'FamilyW.Confirmation.Section',
          },
        }}
        data={[
          {
            id: 'userDetails',
            avatar: {
              text: name,
            },
            title: name,
            subtitle2: kidMobile,
          },
        ]}
      />

      <CardDetails
        header={{
          label: {key: 'FamilyW.Confirmation.Title2'},
        }}
        cellType="keyValCellView"
        data={topupDetailsList}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(AutoTopUpDetails);
