import * as React from 'react';
import {StyleSheet, Dimensions, View} from 'react-native';
import {AppStyles} from '../../App.style';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const style = StyleSheet.create({
    CATcontainer: {
        flexDirection: 'row',
        borderRadius: 60,
        padding: 6,
        justifyContent: 'center',
        alignItems: 'center',
    },
    active: {
        backgroundColor: AppStyles.body_bg_color_1,
    },
    inactive: {
        backgroundColor: AppStyles.body_bg_color_5,
    },
});

export default style;
