import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const btHeight = 40;
const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        height: btHeight,
        borderRadius: btHeight / 2
    },
    ctaTxt: {
        fontSize: Util.Functions.FontSize(18)
    },
    primaryContainer: {
        borderColor: AppStyles.btn_border_color_1,
        borderWidth: AppStyles.btn_border_color_1 === null ? 0 : 1,
        backgroundColor: AppStyles.btn_bg_color_1,
        shadowColor: AppStyles.btn_shadow_color_1,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: AppStyles.btn_shadow_color_1 === null ? 0 : 0.3,
        shadowRadius: 5,
        elevation: 1
    },
    secondaryContainer: {
        borderColor: AppStyles.btn_border_color_2,
        borderWidth: AppStyles.btn_border_color_2 === null ? 0 : 1,
        backgroundColor: AppStyles.btn_bg_color_2,
        shadowColor: AppStyles.btn_shadow_color_2,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: AppStyles.btn_shadow_color_2 === null ? 0 : 0.3,
        shadowRadius: 5,
        elevation: 1
    },
    tertiaryContainer: {
        borderColor: AppStyles.btn_border_color_3,
        borderWidth: AppStyles.btn_border_color_3 === null ? 0 : 1,
        backgroundColor: AppStyles.btn_bg_color_3,
        shadowColor: AppStyles.btn_shadow_color_3,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: AppStyles.btn_shadow_color_3 === null ? 0 : 0.3,
        shadowRadius: 5,
        elevation: 1
    },

});
export default style;
