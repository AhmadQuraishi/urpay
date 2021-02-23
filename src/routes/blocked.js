// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Clipboard from '@react-native-community/clipboard';
import {SliderModal} from '../components/SliderModal';
import Text from '../components/Text';
import {Util} from '../util';
import PageContainer from '../components/PageContainer';
import {getUniqueId} from 'react-native-device-info';
import {SetToast} from '../redux/redux.actions/setToast';
import {useDispatch} from 'react-redux';
import Button from '../components/Button';

type Props = {};
export const BlockedDevice = (props: Props) => {
    const dispatch = useDispatch();
    const copy = () => {
        Clipboard.setString(getUniqueId());
        dispatch(SetToast('Device id has been copied successfully', 'success'));
    };
    return (
        <SliderModal title={'Access Denied'} selectedHeightIndex={1} isModal={false}
                     heightSizes={[Util.Functions.GetDeviceDimensions().height * 0.5]}>
            <PageContainer withPadding={true}>
                <Text size={8} style={{textAlign: 'center'}} weight={'light'}>
                    Your device is not authorized to access the application.{'\n\n'}
                    Please share below ID with mobile app team to enable your device
                </Text>
                <Text size={10} weight={'bold'} style={{textAlign: 'center', marginVertical:15}}>
                    {getUniqueId()}
                </Text>
                <Button label={'Copy ID'} action={copy} type={'primary'}/>
            </PageContainer>
        </SliderModal>
    );
};
