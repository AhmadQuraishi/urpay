import * as React from 'react';
import {Dimensions, StyleSheet, I18nManager} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const _width = Dimensions.get('window').width;
const style = StyleSheet.create({
    mainContainer: {
        height: 150,
        width: "100%",
        marginTop: 20,
    },
    insideContainer: {
        borderRadius: AppStyles.card_border_radius,
        marginLeft: 10,
        height: "100%",
        width: _width - 30,
        overflow: 'hidden',
        backgroundColor:AppStyles.card_bg_color,
    },
    img: {
        position: 'absolute',
        height: "100%",
        width: "100%",
        transform: [{rotateY: I18nManager.isRTL ? '180deg' : '0deg'}],
    },
    textContainer: {
        width: '100%',
        height: '100%',
        padding:20,
        justifyContent:'center',
        //alignItems:'center'
    },

    text_2: {
        marginTop: 5,
        width:200,
    }
});

export default style
