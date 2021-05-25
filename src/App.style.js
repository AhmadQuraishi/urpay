// @flow

import * as React from 'react';
import {Platform, StyleSheet} from 'react-native';
import {color} from 'react-native-reanimated';
import {Util} from './util';
import {hasNotch} from 'react-native-device-info';

const platformTabHandel = () => {
    if (Platform.OS === 'android') {
        return 10;
    }
    return 0;
};

class AppStyles {

    //=========== COLORS ============
    primary_color_1 = '#0c1256';
    primary_color_2 = '#142e8c';
    primary_color_3 = '#C86A13';
    primary_color_4 = '#FFFFFF';

    secondary_color_1 = '#6f0091';
    secondary_color_2 = '#f02b3a';
    secondary_color_3 = '#e00000';
    secondary_color_4 = '#fdb725';
    secondary_color_5 = '#787E8C';


    supporting_color_1 = '#1445b9';
    supporting_color_2 = '#071e74';
    supporting_color_3 = '#47c7ec';
    supporting_color_4 = '#000928';
    supporting_color_5 = '#85b8fd';

    base_color_1 = '#000000';
    base_color_2 = '#333333';
    base_color_3 = '#444444';
    base_color_4 = '#6d6d6d';
    base_color_5 = '#7c7c7c';
    base_color_6 = '#a9a9a9';
    base_color_7 = '#b3b3b3';
    base_color_8 = '#e5e5e5';
    base_color_9 = '#f3f3f3';
    base_color_10 = '#ffffff';

    indication_color_1 = '#1445b9';
    indication_color_2 = '#3ccbf0';
    indication_color_3 = '#47c6b4';
    indication_color_4 = '#c2cdd6';

    body_bg_color_1 = '#142e8c';
    body_bg_color_2 = '#1445b9';
    body_bg_color_3 = '#56A3A6';
    body_bg_color_4 = '#f2f2f2';
    body_bg_color_5 = '#ffffff';
    body_bg_color_6 = '#20242a';
    body_bg_color_7 = '#2a3036';
    body_bg_color_8 = '#000000';

    gradiant_color_1 = ['#042570', '#4e72bb'];
    gradiant_color_2 = ['#6f0091', '#f02b3a'];
    gradiant_color_3 = ['#e00000', '#fdb725'];
    gradiant_color_4 = ['#198300', '#5de000'];
    gradiant_color_5 = ['#1445b9', '#47c7ec'];
    gradiant_color_6 = ['#142E8C', '#1445b9'];


    disabled_opacity: number = 0.5;
    header_height = hasNotch() ? 90 : 60;
    dashboard_header_height = hasNotch() ? 120 : 80;
    inputHeight = 50;
    page_padding = 15;
    card_border_radius = 10;
    tabs_height = hasNotch() ? 90 + platformTabHandel() : 70 + platformTabHandel();

    shadow(size?: number = 2) {
        return (
            {
                shadowColor: this.base_color_1,
                shadowOffset: {
                    width: size,
                    height: size,
                },
                shadowOpacity: 0.1,
                shadowRadius: 5,
                elevation: 3,
            }
        );
    }

    constructor(colors: Object) {

    }

    setColors(colors: Object) {

        this.isYouth = false;
    }
}

module.exports.AppStyles = new AppStyles();

