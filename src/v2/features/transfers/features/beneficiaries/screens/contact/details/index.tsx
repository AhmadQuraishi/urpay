import React, {useMemo} from 'react';

import {useSelector} from 'react-redux';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import ActionBar from 'src/v2/components/organisms/actionBar';
import CardDetailsWithTransactions from 'src/v2/components/organisms/cardDetailsWithTransactions';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import styles from './styles';
import useController from './useController';

export default function ContactBeneficiaryDetails() {
  const style = useStyle(styles);
  const {details, fullName, badgeIconName, targetMobileNumber, actionItems} =
    useController();
  const useWallet = useSelector(getUserWallets)[0];

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopRemitt.BenPDet.Title1'},
        closeIndicator: 'POP',
      }}>
      <View style={style.profileSection}>
        <VerticalCellView
          text={fullName}
          imageName={details?.img}
          badgeIconName={badgeIconName}
          badgeSize="large"
          title={fullName}
          subtitle={targetMobileNumber}
          size="large"
        />
      </View>

      <View style={style.actionButtonsContainer}>
        <ActionBar actionItems={actionItems} />
      </View>

      {targetMobileNumber && (
        <CardDetailsWithTransactions
          navigationConfig={{
            header: {
              title: {key: 'neopInterna.TransTT.Title1'},
              subtitle: {key: 'neopInterna.TransTT.Description'},
            },
            filters: {
              available: [],
            },
            hideAccountStatement: true,
            hideBanner: true,
            params: {
              counterpartMobileNumber: targetMobileNumber,
            },
          }}
        />
      )}
    </ScreenWithScroll>
  );
}
