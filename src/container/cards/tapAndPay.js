// @flow
import * as React from 'react';
import {Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions} from 'react-native';

import {SliderModal_Expandable} from '../../components/SliderModal.Expandable';
import style from './style';

type Props = {};

//export const TapAndPay = React.createContext(null);
export const TapAndPay = (props) => {

    return (
        <SliderModal_Expandable ref={props.modalRef} showingHeight={200} totalHeight={250} blurBG={20}
                                bgColor={'#333333'}
                                bgOpacity={1}>
            {/*<View style={style.tapAndPayOpen}><Text style={style.tapAndPayText}>{"Tap & Pay Cards"}</Text></View>*/}
            <View style={style.tapAndPay}><Text style={style.tapAndPayText}>{'Tap & Pay Cards'}</Text></View>
        </SliderModal_Expandable>


    );
};



