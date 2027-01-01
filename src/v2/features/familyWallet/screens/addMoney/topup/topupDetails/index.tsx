import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import useController from './controller';
import styles from './styles';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';

const TopUpDetails = () => {
  const {userName, mobileNumber, amount,isLoading,  moveToValidation} = useController();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {
          key: 'neopFamilyWallet.ConfTransf.Header',
        },
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {
            key: 'General.Confirm',
          },
          onPress: moveToValidation,
          loading:isLoading
        },
      }}
      style={{
        gap: 24,
        marginTop: 8,
      }}>
      <CardDetails
        header={{
          label: {
            key: 'neopFamilyWallet.ConfTransf.Section1',
          },
        }}
        cellType="keyValCellView"
        data={[
          {
            id: 'amount',
            title: {
              key: 'neopFamilyWallet.ConfTransf.Label',
            },
            amount: amount,
          },
        ]}
      />

      <CardDetails
        header={{
          label: {
            key: 'neopFamilyWallet.ConfTransf.Section2',
          },
        }}
        data={[
          {
            id: 'userDetails',
            avatar: {
              text: userName,
            },
            title: userName,
            subtitle2: mobileNumber,
          },
        ]}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(TopUpDetails);
