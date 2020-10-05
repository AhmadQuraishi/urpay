// @flow
import * as React from 'react';
import {View} from 'react-native';
import {RNCamera} from 'react-native-camera';
import style from './style';
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import {Util} from "../../util";


type Props = {};
export const Login_WithCamera = (props: Props): * => {
    return (
        <View style={style.mainContainer}>
            <RNCamera captureAudio={false} style={{width: '100%', height: '100%'}}/>
            <View style={style.overlay}/>
            <Icon name={'Scanning'} width={300} height={300} fill={'#fff'} style={{position: 'absolute'}}/>
            <View style={style.centerIcon}>
                <View style={{width:30, height:30}}>
                    <Icon name={'ScanQR'}/>
                </View>
                <Text style={{
                    marginTop:3,
                    textAlign: 'center',
                    color: '#fff',
                    fontSize: Util.FontSize(8),
                    fontWeight: "300",
                }}>Scan QR Code</Text>
            </View>
        </View>
    );
};
