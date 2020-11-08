// @flow

import * as React from 'react';
import {StyleSheet} from 'react-native';
import {color} from "react-native-reanimated";
import {Util} from "./util";


class AppStyles {

    //=========== COLORS ============
    primary_color_1 = '#0c1256';
    primary_color_2 = '#142e8c';
    primary_color_3 = '#198300';
    primary_color_4 = '#5de000';

    secondary_color_1 = '#6f0091';
    secondary_color_2 = '#f02b3a';
    secondary_color_3 = '#e00000';
    secondary_color_4 = '#fdb725';

    supporting_color_1 = '#1445b9';
    supporting_color_2 = '#3ccbf0';
    supporting_color_3 = '#47c6b4';
    supporting_color_4 = '#c2cdd6';
    supporting_color_5 = '#f3f7fd';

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
    body_bg_color_3 = '#3cccf1';
    body_bg_color_4 = '#f3f7fd';
    body_bg_color_5 = '#ffffff';
    body_bg_color_6 = '#20242a';
    body_bg_color_7 = '#2a3036';
    body_bg_color_8 = '#000000';

    gradiant_color_1 = ['#0c1256', '#142e8c'];
    gradiant_color_2 = ['#6f0091', '#f02b3a'];
    gradiant_color_3 = ['#e00000', '#fdb725'];
    gradiant_color_4 = ['#198300', '#5de000'];



    disabled_opacity: number = 0.5;
    header_height = 60;
    page_padding = 15;
    card_border_radius = 10;





    header_bg_color_1 = '#142e8c';
    header_txt_color_1 = '#fff';

    content_heading_color_1 = '#1445b9';
    content_text_color_1 = '#444444';

    content_heading_color_2 = '#fff';
    content_text_color_2 = '#fff';

    content_heading_color_3 = '#777';
    content_text_color_3 = '#000';

    content_text_color_4 = '#222';

    body_bg_color_1 = '#f3f7fd';
    body_bg_color_2 = '#fff';
    body_bg_color_3 = '#1445b9';
    body_bg_color_4 = '#1445b9'

    icon_color_1 = '#1445b9';//header icons
    icon_color_2 = '#fff';
    icon_color_3 = '#babfca';


    btn_bg_color_1 = '#f02b3a';
    btn_border_color_1 = null;
    btn_text_color_1 = '#fff';
    btn_shadow_color_1 = '#f02b3a';


    btn_bg_color_2 = '#f3f7fd';
    btn_text_color_2 = '#1445b9';
    btn_shadow_color_2 = null;
    btn_border_color_2 = "#1445b0";


    btn_bg_color_3 = '#3cccf1';
    btn_border_color_3 = null;
    btn_text_color_3 = '#fff';
    btn_shadow_color_3 = '#0e53a0';

    btn_icon_bg_color_1 = '#fff';
    btn_icon_circle_bg_color_1 = '#53BFA2';
    btn_icon_color_1 = '#fff';
    btn_icon_border_color_1 = null;
    btn_icon_text_color_1 = '#000';
    btn_icon_shadow_color_1 = '#0e53a0';

    card_bg_color_1 = '#fff';
    card_shadow_color_1 = '#8e979f';

    card_bg_color_2 = '#1445b9';
    card_shadow_color_2 = '#1445b9';


    input_bg_color_1 = '#fff';
    input_shadow_color_1 = '#0013ad';
    input_border_color_1 = null;
    input_text_color_1 = '#444444';
    input_label_color_1 = '#000';

    input_bg_color_2 = '#314eb3';
    input_shadow_color_2 = null;
    input_border_color_2 = "#314eb3";
    input_text_color_2 = '#fff';
    input_label_color_2 = '#ccc';

    input_bg_color_3 = '#ccc';
    input_shadow_color_3 = '#ccc';
    input_border_color_3 = '#ccc';
    input_text_color_3 = '#ccc';
    input_label_color_3 = '#ccc';


    nav_link_color_1 = '#babfca';
    nav_link_color_2 = '#1445b9';
    nav_link_color_3 = '#fff';
    nav_bg_1 = '#fff';

    gradient_color_1 = ['#1b51cd', '#1b51cd', '#3db3f4'];
    gradient_color_2 = ['#3d6dd9', '#53BFA2'];
    gradient_color_3 = ['', ''];

    danger_color = '#fe5f5f';

    constructor(colors: Object) {

    }

    setColors(colors: Object) {

        this.isYouth = false

    }
}

module.exports.AppStyles = new AppStyles();

