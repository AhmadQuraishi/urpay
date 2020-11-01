// @flow

import * as React from 'react';
import {StyleSheet} from 'react-native';
import {color} from "react-native-reanimated";


class AppStyles {

    header_bg_color = '#2d4396';
    header_txt_color = '#fff';
    header_icon_color = '#fff';


    primary_heading_color = '#2d4396';
    primary_description_color = '#2d4396';





    otp_bg_color = '#2d4396';
    otp_heading_color = '#2d4396';
    otp_description_color = '#2d4396';

    dashboard_header_bg_color = '#2d4396';
    dashboard_header_txt_color = '#2d4396';
    dashboard_header_icon_color = '#2d4396';
    dashboard_header_cta_color = '#2d4396';
    dashboard_curve_card_color = '#2d4396';
    dashboard_curve_card_text_color = '#2d4396';
    dashboard_icon_color = '#2d4396';
    dashboard_card_bg_color = '#2d4396';
    dashboard_card_shadow_color = '#2d4396';
    dashboard_card_txt_color = '#2d4396';
    dashboard_card_icon_color = '#2d4396';

    cta_primary_color_bg = '#2d4396';
    cta_primary_color_border = '#2d4396';
    cta_primary_color_text = '#fff';
    cta_primary_color_shadow = '#2d4396';

    cta_secondary_color_bg = '#00b894';
    cta_secondary_color_border = '#00b894';
    cta_secondary_color_text = '#fff';
    cta_secondary_color_shadow = '#00b894';

    cta_tertiary_color_bg = '#2d4396';
    cta_tertiary_color_border = '#2d4396';
    cta_tertiary_color_text = '#2d4396';
    cta_tertiary_color_shadow = '#2d4396';


    promotion_heading_color = '#2d4396';
    promotion_description_color = '#2d4396';

    bg_color_default = '#2d4396';
    // bg_color_2= '#2d4396';
    bg_color_3 = '#2d4396';

    form_bg_color = '#2d4396';
    form_field_border_color = '#2d4396';
    form_field_text_color = '#2d4396';
    form_field_label_color = '#2d4396';
    form_description_text_color = '#2d4396';

    nav_bg_color = '#2d4396';
    nav_text_color = '#2d4396';
    nav_icon_color = '#2d4396';


    card_bg_color = '#2d4396';
    card_heading_color = '#2d4396';
    card_description_color = '#2d4396';
    card_icon_color = '#2d4396';

    //============= general ==============
    disabled_opacity: number = 0.5;
    header_height = 60;
    page_padding = 15;
    card_border_radius = 10;

    isYouth: boolean = false;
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
    youth_bg_color: string = '#d6fffb';

    border_light: string = '#6d7691';
    border_dark: string;

    header_bg_color_1: string = '#2d4396';
    header_bg_color_2: string = '#ffffff';

    icon_color_1: string = '#fff';
    icon_color_2: string = '#2d4396';
    icon_color_3: string = '#6d7691'

    card_bg_color: string = '#fff';

    shadow_color_1: string = '#000';
    shadow_color_2: string = '#2d4396';

    //============= fonts ================

    font_light: string = '#6d7691';
    font_lighter: string = '#8cd6ef';
    font_dark: string = '#444444';
    font_colored: string = '#1838B6';
    font_white: string = '#fff';
    //============= inputField ================

    inputField_color_1: string = '#9f9f9f';
    inputField_color_2: string = '#1838B6'
    inputField_success: string = '#00b894';
    inputField_warning: string = '#fe5f5f';
    inputField_selected_border: string = '#1838B6';
    //=========== buttons ===============
    button_primary: string = '#2d4396';
    button_secondary: string = '#3cccf1';
    button_dark: string = '#000';
    button_white: string = "#fff"
    button_disabled: string = '#e9e9e9';
    button_success: string = '#00b894';
    button_warning: string = '#fe5f5f';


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


        this.bg_color_1 = colors['bg_color_1'];
        this.bg_color_2 = colors['bg_color_2'];

        this.border_dark = colors['border_dark'];
        this.border_light = colors['border_light'];

        this.font_dark = colors['font_dark'];
        this.font_light = colors['font_light'];


        this.header_bg_color_1 = colors['header_bg_color_1'];
        this.header_bg_color_2 = colors['header_bg_color_2'];

        this.icon_color_1 = colors['icon_color_1'];
        this.icon_color_2 = colors['icon_color_2'];

        //============= fonts ================

        this.font_light = colors['font_light'];
        this.font_dark = colors['font_dark'];
        this.font_colored = colors['font_colored'];
        this.font_white = colors['font_white'];

        //============= inputField ================

        this.inputField_color_1 = colors['inputField_color_1'];
        this.inputField_color_2 = colors['inputField_color_2'];
        this.inputField_success = colors['inputField_success'];
        this.inputField_warning = colors['inputField_warning'];
        this.inputField_selected_border = colors['inputField_selected_border'];

        // //=========== buttons ===============
        this.button_primary = colors['button_primary'];
        this.button_secondary = colors['button_secondary'];
        this.button_dark = colors['button_dark'];
        this.button_white = colors['button_white'];
        this.button_disabled = colors['button_disabled'];
        this.button_success = colors['button_success'];
        this.button_warning = colors['button_warning'];

        this.isYouth = colors['color_9'] !== '#000'

    }
}

module.exports.AppStyles = new AppStyles();

