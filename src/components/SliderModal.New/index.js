// @flow
import * as React from 'react';
import {DeviceEventEmitter, Modal, TouchableOpacity, View} from 'react-native';
import CustomToast from '../customToast';
import {BlurContainer} from '../BlurContainer';
import style from '../../container/topup.options/style';
import {ToupOptions_SectionsContainer} from '../../container/topup.options/sectionsContainer';
import {_CardHeader} from './cardHeader';
import {Util} from '../../util';

type Props = {
    header: string,
    isOpen: boolean,
    close: ()=>void,
};
export const SliderModalNew = (props: Props) => {

    const close = () => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        props.close();
    };


    return (
        <Modal visible={props.isOpen} transparent={true} animationType={'slide'}>
            <CustomToast isParent={false}>
                <BlurContainer blurAmount={1} type={'dark'}
                               style={{width: '100%', height: '100%', position: 'absolute'}}>
                    <View style={{width: '100%', height: '100%', justifyContent: 'flex-end'}}>
                        <TouchableOpacity style={{width: '100%', height: '100%', position: 'absolute', top: 0, left: 0}}
                                          onPress={close}/>
                        <View style={[style.mainContainer]}>
                            <View>
                                <_CardHeader close={close} header={props.header}/>
                                {
                                    props.isOpen === true ? props.children : null
                                }
                            </View>
                        </View>
                    </View>
                </BlurContainer>
            </CustomToast>
        </Modal>
    );
};

