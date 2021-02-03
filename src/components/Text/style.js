import {StyleSheet, I18nManager} from 'react-native';
import {Util} from '../../util';

const style = StyleSheet.create({
    arabicFontFamily: {
        fontFamily: 'Cairo-Regular',
    },
    bold: {
        fontWeight: '600',
        fontFamily: I18nManager.isRTL === true ? 'Cairo-Bold' : null,
    },
    regular: {
        fontWeight: '400',
        fontFamily: I18nManager.isRTL === true ? 'Cairo-Bold' : null,
    },
    light: {
        fontWeight: '300',
        fontFamily: I18nManager.isRTL === true ? 'Cairo-Bold' : null,
    },
});

export default style;
