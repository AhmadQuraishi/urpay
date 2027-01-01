// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useRoute} from '@react-navigation/core';
import {
  NafathVerification,
  PURPOSE,
  SOURCE,
} from '../Profile.Verification/NafathVerification';

export const ProfileChangeMobileNafath = (props) => {
  const route = useRoute();
  const {random = ''} = route?.params ?? {};

  return (
    <NafathVerification
      {...getTestId('NafathVerification.d3ab1d8f-f329-cf3a-93fe-486861762095')}
      random={random}
      purpose={PURPOSE.UPDATE_PHONE_NUMBER}
      source={SOURCE.AFTER_LOGIN}
      nafathPurposeId="Change Mobile Verification"
    />
  );
};
