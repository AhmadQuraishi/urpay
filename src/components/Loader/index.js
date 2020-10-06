// @flow
import * as React from 'react';
import {View, Modal} from 'react-native';
import style from './style';
import Text from "../Text";
import Icon from "../Icons";


type Props = {
    visible: boolean,
};
export const Loader = (props: Props) => {
    return (
        <Modal visible={props.visible} animationType={'fade'} transparent={true} hardwareAccelerated={false}>
            <View style={style.mainContainer}>
                <View style={style.insideContainer}>
                    <Icon name={'Animation_Loading'}/>
                </View>
            </View>
        </Modal>
    );
};
