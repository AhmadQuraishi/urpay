//@flow
import * as React from 'react';

import {memo} from 'react';
import {useTranslation} from 'react-i18next';
import {Util} from 'src/util';
import {BottomSheet} from 'src/features/sadad/components';
import {useDispatch} from 'react-redux';

type Props = {
  modalRef: any,
};

const SupportContactModal = ({modalRef}: Props): React.Node => {
  const {t} = useTranslation();
  const dispatch = useDispatch();

  return (
    <BottomSheet
      modalHeight={400}
      modalRef={modalRef}
      icon={{name: 'callOutGoing'}}
      title={t('Help.Call.Title')}
      description={t('Help.Call.Description')}
      buttonTop={{
        label: t('InsideKSA.Button'),
        action: () => {
          modalRef.current?.close();
          Util.Functions.callCustomerSupport(dispatch, '+966115218444');
        },
      }}
      buttonBottom={{
        type: 'secondary',
        label: t('OtherCountry.Button'),
        action: () => {
          modalRef.current?.close();
          Util.Functions.callCustomerSupport(dispatch, '8001000081');
        },
      }}
    />
  );
};

export default memo(SupportContactModal);
