// @flow
import {StatusBar, Platform, Dimensions} from 'react-native';
import {getBrand, hasNotch} from 'react-native-device-info';

const hasNotchAndIphone = () => hasNotch() && getBrand() === 'Apple';

const platformTabHandel = () => {
  if (Platform.OS === 'android') {
    return 10;
  }
  return 0;
};

class AppStyles {
  refresh() {}
  isDark = false;
  //=========== Backgrounds =========
  background_image_home_header = null;
  background_default = '#F4F6F9';
  background_action = '#2259FF';
  background_light = '#FFFFFF';
  background_dark = '#000000';
  background_disabled = '#EAECF0';
  input_default = this.background_light;

  //=========== Buttons ============

  button_primary = '#2259FF';
  button_disabled = '#EAECF0';
  button_secondary = '#DFF0FF';
  button_action = '#2259FF';
  button_tertiary_inverted = '#ffffff1a';
  button_tertiary = '#DFF0FF';
  button_inverted = '#FFFFFF';

  //=========== Skeletons ============

  skeleton_primary = '#FFFFFF';
  skeleton_secondary = '#EAECF0';

  //==========PRIMARY=======

  primary_50 = '#DFF0FF';
  primary_100 = '#BEDCFF';
  primary_200 = '#4E92F8';
  primary_300 = '#0079EB';
  primary = '#2259FF'; //  ----> 400
  primary_500 = '#193FB5';
  primary_600 = '#071D64';

  primary_turquoise_50 = '#E5F8FF';
  primary_turquoise_100 = '#C2EEFF';
  primary_turquoise_200 = '#A3E5FF';
  primary_turquoise_300 = '#80DBFF';
  primary_turquoise = '#5CD2FF'; //  ----> 400
  primary_turquoise_500 = '#3CB7E7';
  primary_turquoise_600 = '#0096D1';

  secondary_green_50 = '#EAFCF6';
  secondary_green_100 = '#A8F4D9';
  secondary_green_200 = '#83EFCA';
  secondary_green_300 = '#4EE8B3';
  secondary_green = '#2AE3A3'; //  ----> 400
  secondary_green_500 = '#1D9F72';
  secondary_green_600 = '#1A8A63';

  secondary_purple_50 = '#F6F1FF';
  secondary_purple_100 = '#DCC6FF';
  secondary_purple_200 = '#CDAEFF';
  secondary_purple_300 = '#B88CFF';
  secondary_purple = '#A974FF'; //  ----> 400
  secondary_purple_500 = '#7651B3';
  secondary_purple_600 = '#67479C';

  secondary_pink_50 = '#FFF1F4';
  secondary_pink_100 = '#FFC4D1';
  secondary_pink_200 = '#FFABBF';
  secondary_pink_300 = '#FF87A3';
  secondary_pink = '#FF6E90'; //  ----> 400
  secondary_pink_500 = '#B34D65';
  secondary_pink_600 = '#9C4358';

  secondary_yellow_50 = '#FEF6EA';
  secondary_yellow_100 = '#FDE5A9';
  secondary_yellow_200 = '#FAD180';
  secondary_yellow_300 = '#FAB651';
  secondary_yellow = '#F9A72D'; //  ----> 400

  secondary_yellow_500 = '#AE751F';
  secondary_yellow_600 = '#98661B';

  //============ DARK / LIGHTS =============

  dark = '#000000';
  light = '#FFFFFF';

  background_light_5 = 'rgba(255,255,255,0.05)';
  background_light_10 = 'rgba(255,255,255,0.1)';
  background_light_20 = 'rgba(255,255,255,0.2)';
  background_light_30 = 'rgba(255,255,255,0.3)';
  background_light_40 = 'rgba(255,255,255,0.4)';
  background_light_50 = 'rgba(255,255,255,0.5)';
  background_light_60 = 'rgba(255,255,255,0.6)';
  background_light_70 = 'rgba(255,255,255,0.7)';
  background_light_80 = 'rgba(255,255,255,0.8)';
  background_light_90 = 'rgba(255,255,255,0.9)';

  background_dark_5 = 'rgba(0,0,0,0.05)';
  background_dark_10 = 'rgba(0,0,0,0.1)';
  background_dark_20 = 'rgba(0,0,0,0.2)';
  background_dark_30 = 'rgba(0,0,0,0.3)';
  background_dark_40 = 'rgba(0,0,0,0.4)';
  background_dark_50 = 'rgba(0,0,0,0.5)';
  background_dark_60 = 'rgba(0,0,0,0.6)';
  background_dark_70 = 'rgba(0,0,0,0.7)';
  background_dark_80 = 'rgba(0,0,0,0.8)';
  background_dark_90 = 'rgba(0,0,0,0.9)';

  background_gray_10 = 'rgba(106, 116, 131, 0.1)';

  //=========== OTP =============

  otp_empty = '#fff';
  otp_filling = this.primary_200;
  otp_filled = this.primary_50;

  //==========System===========

  content_positive = '#1D9F72';
  content_warning = '#AE751F';
  content_negative = '#E82C2C';
  content_accent = '#2259FF';

  background_positive = '#2BB784';
  background_warning = '#FAB651';
  background_negative = '#F05454';
  background_accent = '#4E92F8';

  background_light_positive = '#EEFBF6';
  background_light_warning = '#FEF6EA';
  background_light_negative = '#FEF6F6';
  background_light_accent = '#E5F3FF';

  border_positive = this.background_positive;
  border_warning = this.secondary_yellow;
  border_negative = this.content_negative;
  border_accent = this.background_accent;
  border_light_accent = this.background_light_accent;

  //==========Neutrals========
  neutrals_1000 = '#131922';
  neutrals_950 = '#1F252D';
  neutrals_900 = '#2B313B';
  neutrals_800 = '#3C4553';
  neutrals_700 = '#4A5668';
  neutrals_600 = '#556277';
  neutrals_500 = '#677388';
  neutrals_400 = '#8E9AAE';
  neutrals_300 = '#B1BDD1';
  neutrals_200 = '#CFD5DD';
  neutrals_100 = '#EAECF0';
  neutrals_50 = '#F4F6F9';

  //==============content============
  content_heading = this.neutrals_1000;
  content_body = this.neutrals_1000;
  content_paragraph = this.neutrals_500;
  content_action = this.primary;
  content_action_light = this.primary;
  content_secondary = this.secondary_yellow;
  content_tertiary = this.primary_50;
  content_disabled = this.neutrals_300;
  content_inverted = this.light;
  content_tabBar = this.primary;

  //==============Border===========
  border_default = this.neutrals_100;
  border_dark = this.neutrals_500;
  border_action = this.primary;
  border_secondary = this.secondary_yellow;

  //===========header===========
  header_background = 'transparent';
  header_status_bar_background = 'transparent';
  header_status_bar_content_style = 'dark-content';
  header_icon_background = this.primary_50;
  header_icon_fill = this.content_action;
  header_text = this.content_heading;
  header_title = this.content_heading;

  header_action_background = this.background_action;
  header_action_status_bar_background = this.background_action;
  header_action_status_bar_content_style = 'light-content';
  header_action_icon_background = this.background_light_10;
  header_action_icon_fill = this.content_inverted;
  header_action_text = this.content_inverted;
  header_action_title = this.content_inverted;

  background_status_bar = 'dark-content';
  //=========== Chips =============

  chips_active_background = this.primary;
  chips_active_content = this.content_inverted;

  chips_inactive_background = this.button_inverted;
  chips_inactive_content = this.content_paragraph;



  //=========== COLORS ============

  premium = '#04113C';

  solid_color_10 = '#FA682A';
  solid_color_12 = this.primary_turquoise_500;
  solid_color_17 = '#356BA8';
  solid_color_21 = this.primary_turquoise;
  solid_color_25 = this.primary_turquoise_500;

  solid_color_36 = '#3f5b8666';
  banner_color_1 = '#D89400';

  solid_color_29 = '#768596'; // ----> Credit Cards Colors
  solid_color_30 = '#F43653';
  solid_color_31 = '#1434CB';
  solid_color_32 = '#141413';

  opacity_light_grey = 'rgba(106, 116, 131, 0.2)';
  header_gradiant = [
    this.background_action,
    this.background_action,
    this.background_action,
  ];
  gradiant_color_1 = [this.background_action, this.background_action];
  premium_gradiant = [this.background_action, this.background_action];
  premium_gradiant2 = [this.background_action, this.background_action];
  premium_header = [this.premium, 'rgba(8,28,85,0.6)', 'rgba(8,28,85,0.2)'];
  gradiant_color_2 = ['#00C1DE', '#00B5D0'];
  background_action_gradient = ['#00C1DE','#F4F6F9'];

  blur_color_1 = 'rgba(28,50,82,0.2)';
  bar_axis_color = 'rgba(106, 116, 131, 0.2)';

  status_bar_color = this.background_default + 'CC';
  status_bar_color_2 = this.primary + 'CC';

  dark_blue = '#001F7D';
  bg_color_20 = '#1C325280'; // double check
  bg_color_24 = '#0250BE4D'; // double check

  new_color_1 = '#1C325233';
  new_color_2 = '#263238';
  new_color_3 = '#00C1DE';
  new_color_4 = '#E36386';
  new_color_5 = '#F5A800';
  new_color_6 = '#FAA53A';
  new_color_7 = '#EE5E85';
  new_color_8 = '#8265F5';
  new_color_9 = '#6c7482';
  new_color_10 = '#06B738';
  new_color_11 = '#476CEE';
  new_color_12 = '#137DE0';
  new_color_13 = '#F05454';
  new_color_14 = '#C25472';
  new_color_15 = '#FB668E';
  new_color_16 = '#FEAE76';
  new_color_17 = '#6DD5FF';
  new_color_18 = '#0098ED';
  new_color_19 = '#6C89A4';
  new_color_20 = '#14CC5E';
  new_color_21 = '#EFAF86';
  new_color_22 = '#feae76';
  new_color_23 = '#5cd1ff';
  new_color_24 = '#8e8e8e';
  new_color_25 = '#64D0FF';
  new_color_26 = '#84CC63';
  new_color_27 = '#EAF8F3';
  new_color_28 = '#FFF0EA';
  new_color_29 = '#DADBDC';
  new_color_30 = '#E6EEF5'; // <----- I AM HERE
  new_color_31 = '#2990CC';
  new_color_32 = '#6a748333';
  new_color_33 = '#0065B3';
  new_color_34 = '#0055961A';
  new_color_35 = '#7B7A7A';
  new_color_36 = '#DDD';
  new_color_37 = '#4DBEE8';
  new_color_38 = '#26D193';
  new_color_39 = '#07B293';
  new_color_40 = '#FFA078';
  new_color_41 = '#3344A0';
  new_color_42 = '#C33A6E';
  new_color_43 = '#00D3F2';
  new_color_44 = '#0d7375';
  new_color_45 = '#C34646';
  new_color_46 = '#071e74';
  new_color_47 = '#FFCE00';
  new_color_48 = '#FCEF0A';
  new_color_49 = '#FFC61C';
  new_color_50 = '#ED7422';
  new_color_51 = '#22C23C';
  new_color_52 = '#000928';
  new_color_53 = '#13E0BB';
  new_color_54 = '#FFC162';
  new_color_55 = '#FB6666';
  new_color_56 = '#FFC700';
  new_color_57 = '#1FAF1C';
  new_color_58 = '#00A8DE';
  new_color_59 = '#196B76';
  new_color_60 = '#faa55580';
  new_color_61 = '#4595DF';
  new_color_62 = '#ffffff14';
  new_color_63 = '#C8161D';
  new_color_64 = '#00BFDC';
  new_color_65 = '#E16E86';
  new_color_66 = '#F6AB3E';
  new_color_67 = '#8D8D8F';
  new_color_68 = '#01467A';
  new_color_69 = '#B3B3B3';
  new_color_70 = '#007AFF';
  new_color_71 = '#FF3B30';
  new_color_72 = '#0277A7';
  new_color_73 = '#2093C2';
  new_color_74 = '#6A7483';

  opacity_grey = 'rgba(28, 50, 82, 0.2)';
  new_text_color_1 = '#005596';

  banner_bg_1 = 'rgba(216, 148, 0, .05)';
  new_background_color_1 = 'rgba(0, 85, 150, 0.1)';
  new_background_color_2 = 'rgba(0, 191, 255, 1)';
  new_background_color_3 = 'rgba(81, 85, 89, 0.6)';
  new_background_color_4 = 'rgba(245, 168, 0, 1)';
  new_background_color_5 = 'rgba(43, 183, 132, 1)';
  new_background_color_6 = 'rgba(240, 84, 84, 1)';
  new_background_color_7 = 'rgba(106, 116, 131, 1)';
  new_background_color_8 = 'rgba(234, 248, 243, 1)';
  new_background_color_9 = 'rgba(240, 84, 84, 0.1)';
  new_background_color_10 = 'rgba(245, 168, 0, 0.1)';
  new_background_color_11 = 'rgba(213, 241, 230, 1)';
  new_background_color_12 = 'rgba(225, 227, 230, 1)';
  new_background_color_13 = 'rgb(248,250,252)';
  new_background_color_14 = 'rgb(226,239,253)';
  new_background_color_15 = 'rgba(240, 84, 84, 0.05)';
  new_background_color_16 = 'rgba(245, 168, 0, 0.10)';
  new_background_color_17 = 'rgba(240.12, 84.04, 84.04, 0.10)';
  new_background_color_18 = 'rgba(106, 116, 131, 0.10)';
  new_background_color_19 = 'rgba(0, 193, 222, 0.10)';
  new_background_color_20 = 'rgba(71, 108, 238, 0.10)';
  new_background_color_21 = 'rgba(240, 84, 84, 0.10)';
  new_background_color_22 = 'rgba(30, 61, 142, 0.2)';
  new_background_color_23 = 'rgba(103, 115, 136, 0.6)';
  new_background_color_24 = 'rgba(224, 0, 0, 0.11)';
  new_background_color_25 = 'rgba(250, 104, 42, 0.1)';
  new_background_color_26 = 'rgba(43, 183, 132, 0.1)';
  new_background_color_27 = 'rgba(60, 60, 67, 0.36)';
  new_background_color_28 = 'rgba(106, 116, 131, 0.20)';
  new_background_color_29 = 'rgba(0, 85, 150, .3)';
  new_background_color_30 = 'rgba(2, 80, 190, .2)';
  new_background_color_31 = 'rgba(106, 116, 131, 0.05)';
  new_background_color_32 = 'rgba(35, 34, 34, 0.02)'; // <----- I AM HERE
  new_background_color_33 = 'rgba(106, 116, 131, .1)';
  new_background_color_34 = 'rgba(34, 34, 34, 0.6)';
  new_background_color_35 = 'rgba(106, 116, 131, .095)';
  new_background_color_36 = 'rgba(0,85,150,0)';
  new_background_color_37 = 'rgba(0,101,179,0)';
  new_background_color_38 = 'rgba(193, 193, 193, 0.25)';
  new_background_color_39 = 'rgba(255, 0, 0, 0.1)';
  new_background_color_40 = 'rgba(0,65,119,0.69)';
  new_background_color_41 = 'rgba(0,181,208,0.68)';
  new_background_color_42 = 'rgba(2, 80, 190, 0.3)';
  new_background_color_43 = 'rgba(50, 50, 50, .7)';

  ////////  Shadows  ///////
  shadow = (size?: number) => {
    return {
      shadowOpacity: 1,
      elevation: 5,
      shadowRadius: 5,
      shadowOffset: {
        width: size ?? 0,
        height: size ?? 1,
      },
      shadowColor: AppStylesV2.background_dark_5,
    };
  };

  lightShadow = (size?: number, elevation?: number, shadowColor?: string) => {
    return {
      shadowOpacity: 1,
      elevation: elevation ?? 2,
      shadowRadius: 5,
      shadowOffset: {
        width: size ?? 0,
        height: size ?? 1,
      },
      shadowColor: shadowColor ?? this.background_dark_5,
    };
  };

  ////// cards backgrounds /////
  purple = '#5B46DD';
  dodger_blue = '#0C82FE';
  sky_blue = '#36C6CF';
  green = '#2F8D56';
  lime_green = '#6cbf00';
  seaform_green = '#2BB784';
  cherry_Red = '#E82C2C';
  stone_Gray = '#9C9C9C';
  dusty_Gray = '#919090';
  charcoal_Smoke = '#23222233';
  honey_Gold = '#FCD393';
  greenII = '#1D9F72';
  softOrange = '#FEAE76';
  rosePink = '#FB668E';
  lavenderPurple = '#A974FF';
  electric_blue = '#0C82FE';
  oceanBlue = '#137DE0';
  skyBlue = '#0098ED';

  ////// nafath background color /////

  nafath_bg = '#11988D';

  ////// eid game reward card solid color /////

  eid_light_theme_card_bg = '#3A6FFF';
  eid_dark_theme_card_bg = '#31373E';
  eid_solid_white = '#ffffff';

  //////  calculations ///////////

  tabs_height = hasNotchAndIphone()
    ? 70 + platformTabHandel()
    : 55 + platformTabHandel();

  disabled_opacity: number = 0.5;

  border_radius = 16;
  border_radius_sharp = 4;

  border_radius_8 = 8;
  border_radius_12 = 12;
  border_radius_16 = 16;
  border_radius_24 = 24;
  border_radius_50 = 50;

  status_bar_height = StatusBar.currentHeight;
  page_padding = 16;
  field_top_padding = 12;
  header_height = 80;
  squircleParams = {
    cornerSmoothing: 1,
    cornerRadius: this.border_radius,
    fillColor: this.light,
  };

  modalHeight = Dimensions.get('window').height - 50; // from the app style v1
  dashboard_header_height = hasNotchAndIphone() ? 120 : 80;
  dashboard_header_height_extended = hasNotchAndIphone() ? 150 : 110;
  kid_dashboard_header_height = hasNotchAndIphone() ? 120 : 80;
  kid_dashboard_header_height_extended = hasNotchAndIphone() ? 370 : 330;
  inputHeight = 50;
}

export const AppStylesV2 = new AppStyles();

export type AppStylesV2Type = typeof AppStylesV2;

// Light Mood
