import {StyleSheet, I18nManager} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const style = StyleSheet.create({
    mainContainer: {
        flexDirection: I18nManager.isRTL === false ? 'row' : 'row-reverse',
    },
    amount: {
        color: AppStyles.base_color_1,
        marginRight: 5,
    },
    currency: {
        color: AppStyles.base_color_1,
    },
});

export default style;
