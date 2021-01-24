import {StyleSheet, I18nManager} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    closeIcon: {
        position: 'absolute',
        padding: 5,
        zIndex: 5,
        top: AppStyles.page_padding + 5,
        right: AppStyles.page_padding + 5,
    },
    bodyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: AppStyles.page_padding + 30,
    },
    titleText: {
        color: AppStyles.base_color_10,
        textAlign: 'center',
        marginBottom: 5,
        marginTop: 15,
    },
    messageText: {
        color: AppStyles.base_color_10,
        textAlign: 'center',
    },
    animationView: {
        position: 'absolute',
        width: 350,
        height: 300,
        right: I18nManager.isRTL === false ? -10 :null,
        left: I18nManager.isRTL === true ? -10 : null,
        bottom: -30,
    },
});

export default style;
