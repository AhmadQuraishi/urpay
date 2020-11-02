// @flow

import * as React from 'react';
import {StyleSheet} from 'react-native';
import {color} from "react-native-reanimated";
import {Util} from "./util";


class AppStyles {

    //=========== COLORS ============
    header_bg_color_1 = '#2d4396';
    header_txt_color_1 = '#fff';

    content_heading_color_1 = '#2d4396';
    content_heading_color_2 = '#ccc';
    content_heading_color_3 = '#ccc';
    content_text_color_1 = '#ccc';
    content_text_color_2 = '#ccc';
    content_text_color_3 = '#ccc';
    content_text_color_4 = '#ccc';

    body_bg_color_1 = '#f3f7fd';
    body_bg_color_2 = '#fff';
    body_bg_color_3 = '#2d4396';

    icon_color_1 = '#fff';//header icons
    icon_color_2 = '#ccc';
    icon_color_3 = '#ccc';


    btn_bg_color_1 = '#2d4396';
    btn_bg_color_2 = '#ccc';
    btn_bg_color_3 = '#ccc';

    btn_border_color_1 = null;
    btn_border_color_2 = '#ccc';
    btn_border_color_3 = '#ccc';

    btn_text_color_1 = '#fff';
    btn_text_color_2 = '#ccc';
    btn_text_color_3 = '#ccc';

    btn_shadow_color_1 = '#2d4396';
    btn_shadow_color_2 = '#ccc';
    btn_shadow_color_3 = '#ccc';

    card_bg_color_1 = '#ccc';
    card_bg_color_2 = '#ccc';

    card_shadow_color_1 = '#ccc';
    card_shadow_color_2 = '#ccc';


    input_bg_color_1 = '#fff';
    input_bg_color_2 = 'rgba(255,255,255,0.08)';
    input_bg_color_3 = '#ccc';

    input_shadow_color_1 = '#1b51cd';
    input_shadow_color_2 = '#ccc';
    input_shadow_color_3 = '#ccc';

    input_border_color_1 = null;
    input_border_color_2 = '#ccc';
    input_border_color_3 = '#ccc';

    input_text_color_1 = '#ccc';
    input_text_color_2 = '#ccc';
    input_text_color_3 = '#ccc';

    input_label_color_1 = '#000';
    input_label_color_2 = '#ccc';
    input_label_color_3 = '#ccc';

    nav_link_color_1 = '#ccc';
    nav_link_color_2 = '#ccc';
    nav_link_color_3 = '#ccc';
    nav_bg_1 = '#ccc';

    gradient_color_1 = ['#1b51cd', '#1b51cd', '#3db3f4'];
    gradient_color_2 = ['', ''];
    gradient_color_3 = ['', ''];

    danger_color='#fe5f5f';

    //===========================================

    //=========== TEXT ========================
    text_header_title = 15;
    text_header_cta = 13;
    text_normal = 14;
    text_h1 = 14;
    text_h2 = 13;
    text_h3 = 12;
    text_h4 = 11;
    text_sub_title = 11;
    text_button = 13;
    text_nav = 13;
    text_sub_text = 13;
    text_label = 13;
    text_desc = 13;




    //=========================================

    disabled_opacity: number = 0.5;
    header_height = 60;
    page_padding = 15;
    card_border_radius = 10;

    constructor(colors: Object) {

    }

    setColors(colors: Object) {

        this.isYouth = colors['color_9'] !== '#000'

    }
}

module.exports.AppStyles = new AppStyles();

