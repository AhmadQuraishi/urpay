import getTestId from 'urpay/utils/getTestId';
import React, {forwardRef} from 'react';
import {View, Text, Button} from 'react-native';
import HelpAndSupportModal from './helpAndSupportModal';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next'; // Import necessary components and styles
import {HELP_CENTER_ROUTES} from '../constants';

const DuplicateModal = forwardRef(({title, desc}, ref) => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const goHelpAndSupport = () => {
    navigation.navigate(HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD);
    ref?.current?.close();
  };

  return (
    <HelpAndSupportModal
      {...getTestId('HelpAndSupportModal.c0b3be19-68b7-46db-82e0-7bbaf23d4d8d')}
      ref={ref}
      title={t('Help.Duplicates.Title')}
      desc={t('Help.Duplicates.Description')}
      firstButton={{
        action: goHelpAndSupport,
        label: t('Back2HelpCenter.Button'),
        type: 'primary',
      }}
    />
  );
});

export default DuplicateModal;
