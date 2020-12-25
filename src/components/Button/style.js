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
    primaryContainer: {
        borderColor: AppStyles.primary_color_2,
        borderWidth: 0,
        backgroundColor: AppStyles.primary_color_2,
        shadowColor: AppStyles.base_color_6,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 1
    },
    secondaryContainer: {
        borderColor: AppStyles.supporting_color_3,
        borderWidth: 0,
        backgroundColor: AppStyles.supporting_color_3,
        shadowColor: AppStyles.base_color_6,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 1
    },
    tertiaryContainer: {
        borderColor: AppStyles.primary_color_2,
        borderWidth: 1,
        backgroundColor: 'transparent',
        shadowColor: AppStyles.secondary_color_2,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0,
        shadowRadius: 5,
        elevation: 1
    },
    quaternaryContainer: {
        borderColor: '#fff',
        borderWidth: 1,
        backgroundColor: 'transparent',
        shadowColor: AppStyles.secondary_color_2,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0,
        shadowRadius: 5,
        elevation: 1
    },
    disabled: {
        opacity: AppStyles.disabled_opacity
    }

});
export default style;
