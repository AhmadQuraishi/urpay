import { useNavigation, useRoute } from '@react-navigation/core';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import HelpAndSupportModal from 'src/container/helpAndSupport/components/helpAndSupportModal';
import MarketPlacePastOrders from 'src/features/marketplace/screens/orderHistory';
import getTestId from 'urpay/utils/getTestId';
import { HELP_CENTER_ROUTES } from '../../../constants';

function DigitalStoreHelpCenter(props) {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const modalRef = React.useRef();
  const route = useRoute();

  const { classificationCode = '' } = route.params ?? {};
  const backAfterCheck = () => {
    navigation.popToTop();
    modalRef.current.close();
  };

  return (
    <>
      <MarketPlacePastOrders
        {...getTestId('MarketPlacePastOrders.step1')}
        isHelpCenterRoute={true}
        customHeaderTitle={t('HelpSupport.NewTick.Header')}
        customListHeaderTitle={t('HelpSupport.CountHelp.Title')}
        status={['complete']}
        onOrderSelected={(order) => {
          navigation.navigate(HELP_CENTER_ROUTES.digitalStoreItemSelection, {
            selectedOrder: order,
            classificationCode: classificationCode,
          });
        }}
        onCancelPress={() => {
          modalRef.current?.open();
        }}
      />
      <HelpAndSupportModal
        {...getTestId('HelpAndSupportModal.order-selection')}
        ref={modalRef}
        icon={'infoCircleRed'}
        title={t('Help.Exit.Title')}
        desc={t('Help.Exit.Description')}
        firstButton={{
          action: () => modalRef.current?.close(),
          type: 'secondary',
          label: t('NoThanks.Button'),
        }}
        secondButton={{
          action: backAfterCheck,
          type: 'primary',
          label: t('ExitPage.Button'),
        }}
      />
    </>
  );
}

export default DigitalStoreHelpCenter;
