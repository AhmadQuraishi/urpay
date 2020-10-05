// @flow

import * as React from 'react';
import {StyleSheet} from 'react-native';
import {color} from "react-native-reanimated";


class AppStyles {
    //=============== colors ===============
    color_primary: string;
    color_secondary: string;
    color_1: string = '#939CBD';//used in tour indecator
    color_2: string = '#3652bc'; //used in the dashboard (loyalty container)
    color_3: string = '#939CBD'; //used in progressbar backgound
    color_4: string;
    color_5: string;
    color_6: string;
    color_7: string;
    color_8: string;
    color_9: string;
    color_10: string;

    bg_color_1: string = '#f3f7fd';
    bg_color_2: string = '#2d4396';

    border_light: string = '#ffffff';
    border_dark: string;

    header_bg_color_1: string = '#2d4396';
    header_bg_color_2: string = '#ffffff';

    icon_color_1: string = '#fff';
    icon_color_2: string = '#2d4396';
    icon_color_3: string = '#6d7691'

    card_bg_color:string= '#fff';

    shadow_color_1:string='#000';
    shadow_color_2:string='#2d4396';

    //============= fonts ================

    font_light: string = '#6d7691';
    font_lighter: string = '#8cd6ef';
    font_dark: string = '#444444';
    font_colored: string = '#1838B6';
    font_white: string = '#fff';
    //============= inputField ================

    inputField_color_1: string = '#9f9f9f';
    inputField_color_2 : string = '#1838B6'
    inputField_success: string = '#00b894';
    inputField_warning: string = '#fe5f5f';
    inputField_selected_border:string = '#1838B6';
    //=========== buttons ===============
    button_primary: string = '#2d4396';
    button_secondary: string = '#3cccf1';
    button_dark: string = '#000';
    button_white: string = "#fff"
    button_disabled: string = '#e9e9e9';
    button_success: string = '#00b894';
    button_warning: string = '#fe5f5f';
    //============= general ==============
    disabled_opacity: number = 0.5;
    header_height = 60;
    page_padding = 15;
    card_border_radius= 10;

    constructor(colors: Object) {

    }

    setColors(colors: Object) {
        this.color_primary = colors['color_primary'];
        this.color_secondary = colors['color_secondary'];
        this.color_1 = colors['color_1'];
        this.color_2 = colors['color_2'];
        this.color_3 = colors['color_3'];
        this.color_4 = colors['color_4'];
        this.color_5 = colors['color_5'];
        this.color_6 = colors['color_6'];
        this.color_7 = colors['color_7'];
        this.color_8 = colors['color_8'];
        this.color_9 = colors['color_9'];
        this.color_10 = colors['color_10'];

        this.bg_color_1 = color['bg_color_1'];
        this.bg_color_2 = color['bg_color_2'];

        this.border_dark = colors['border_dark'];
        this.border_light = colors['border_light'];

        this.font_dark = colors['font_dark'];
        this.font_light = colors['font_light'];


        this.header_bg_color_1 = colors['header_bg_color_1'];
        this.header_bg_color_2 = colors['header_bg_color_2'];

        this.icon_color_1 = colors['icon_color_1'];
        this.icon_color_2 = colors['icon_color_2'];


    }
}

module.exports.AppStyles = new AppStyles();

