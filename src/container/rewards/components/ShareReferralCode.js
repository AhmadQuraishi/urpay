// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import ButtonV2 from '../../../components/ButtonV2';

type Props = {
  onShare?: () => void,
};

export const ShareReferralCode = (props: Props): React.Node => {
  const {t} = useTranslation();

  return (
    <>
      <ButtonV2
        {...getTestId('ButtonV2.0cdc9f56-19a3-4515-95aa-f2258b13a2c6')}
        label={t('ShareCode.Button')}
        action={props?.onShare}
        size={'large'}
        disabled={!props?.referralCode}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 24,
        }}
      />
    </>
  );
};
