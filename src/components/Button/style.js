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
        borderColor: AppStyles.cta_primary_color_border,
        borderWidth: 1,
        backgroundColor: AppStyles.cta_primary_color_bg,
        shadowColor: AppStyles.cta_primary_color_shadow,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 1
    },
    secondaryContainer: {
        borderColor: AppStyles.cta_secondary_color_border,
        borderWidth: 1,
        backgroundColor: AppStyles.cta_secondary_color_bg,
        shadowColor: AppStyles.cta_secondary_color_shadow,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 1
    },
    tertiaryContainer: {
        borderColor: AppStyles.cta_tertiary_color_border,
        borderWidth: 1,
        backgroundColor: AppStyles.cta_tertiary_color_bg,
        shadowColor: AppStyles.cta_tertiary_color_shadow,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 1
    },

});
export default style;