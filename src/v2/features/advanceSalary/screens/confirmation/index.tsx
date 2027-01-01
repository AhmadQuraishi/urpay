import React from 'react';

import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import Details from './details';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import CancelModal from 'src/v2/features/advanceSalary/components/cancelModal';
import type {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';

const AdvanceSalaryConfirmation: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {offerDetails, confirming, cancelModalRef, onConsent} = useController();

  const amount = (offerDetails as any)?.offer?.depositedAmount || 0;

  const footerProps: IScreenFooterProps = {
    secondaryButton: {
      label: {key: 'Decline.Button'},
      onPress: () => cancelModalRef?.current?.open?.(),
    },
    primaryButton: {
      label: {key: 'Accept.Button'},
      onPress: () => onConsent('ACCEPT'),
      loading: confirming,
    },
  };

  return (
    <ScreenWithScroll
      screenLoader={confirming}
      footerProps={footerProps}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key: 'Confirmation.Header'},
      }}>
      <View style={viewStyle.headerAmountContainer}>
        <AmountLabel amount={amount} amountSize="XXXXL" currencySize="XXL" />
      </View>
      <PageSpace size={24} />
      <Details fields={offerDetails} />
      <PageSpace size={24} />
      <Disclaimer message={'Emkan.DetAvS.Hint1'} showCloseButton={false} />
      <PageSpace size={8} />
      <Disclaimer message={'Emkan.DetAvS.Hint2'} showCloseButton={false} />

      <CancelModal
        modalRef={cancelModalRef}
        onCancel={() => onConsent('DECLINE')}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(AdvanceSalaryConfirmation);
