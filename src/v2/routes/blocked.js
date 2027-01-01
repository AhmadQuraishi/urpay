// @flow
import React from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import {SliderModal} from 'src/components/SliderModal';
import Text from 'src/components/Text';
import {Util} from 'urpay/utils';
import PageContainer from 'src/components/PageContainer';
import {getUniqueIdSync} from 'react-native-device-info';
import {useDispatch} from 'react-redux';

import {SetToast} from 'urpay/redux/redux.actions';
import Button from 'src/components/ButtonV2';

type Props = {};
export const BlockedDevice = (props: Props) => {
  const dispatch = useDispatch();
  const copy = () => {
    Clipboard.setString(getUniqueIdSync());
    dispatch(SetToast('Device id has been copied successfully', 'success'));
  };
  return (
    <SliderModal
      title={'Access Denied'}
      selectedHeightIndex={1}
      isModal={false}
      heightSizes={[Util.Functions.GetDeviceDimensions().height * 0.5]}>
      <PageContainer withPadding={true}>
        <Text size={8} style={{textAlign: 'center'}} weight={'light'}>
          Your device is not authorized to access the application.{'\n\n'}
          Please share below ID with mobile app team to enable your device
        </Text>
        <Text
          size={10}
          weight={'bold'}
          style={{textAlign: 'center', marginVertical: 15}}>
          {getUniqueIdSync()}
        </Text>
        <Button label={'Copy ID'} action={copy} type={'primary'} />
      </PageContainer>
    </SliderModal>
  );
};
