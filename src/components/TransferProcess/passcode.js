// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import Passcode from '../Passcode';
import {SliderModal} from '../SliderModal';
import {TransferProcessContext} from './index';
import {Util} from 'urpay/utils';
import type {TransferProcessContextTypes} from './index';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  close: () => void,
  onSubmit: (pin: string) => Promise<any>,
};
export const TransferProcess_Passcode = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const passCodeModalRef = React.useRef();
  const transferProcessContext: TransferProcessContextTypes = React.useContext(
    TransferProcessContext
  );
  const {height} = Util.Functions.GetDeviceDimensions();

  const onClose = React.useCallback(() => {
    passCodeModalRef.current.onClose();
  }, []);
  return (
    <SliderModal
      {...getTestId('SliderModal.d8ce2f7e-3f17-486f-a812-dd1cf44c4476')}
      ref={passCodeModalRef}
      onClose={props.close}
      bgColor={AppStylesV2.background_light}
      heightSizes={[height]}
      selectedHeightIndex={1}
      isModal={false}>
      <Passcode
        {...getTestId('Passcode.628ed401-fcba-487b-a54f-06e811127826')}
        submitting={false}
        close={onClose}
        message={'Enter Your Code'}
        onSubmit={props.onSubmit}
        title={'Please Enter'}
      />
    </SliderModal>
  );
};
