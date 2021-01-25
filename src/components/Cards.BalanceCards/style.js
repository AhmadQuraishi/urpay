import {StyleSheet, I18nManager} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 10,
        backgroundColor: `rgba(0, 0, 0, 0.4)`,
        borderColor: `rgba(${Util.Functions.HexToRgb('#fff')},0.7)`,
        borderWidth: 0.5,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 5,
    },
    amountContainer: {
        flexDirection: I18nManager.isRTL === false ? 'row' : 'row-reverse',
        alignItems: 'flex-end',
    },
    innerContainer: {
        flex: 1,
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 10,
    },
    color: {color: AppStyles.base_color_10},
    column: {
        flexDirection: 'column',
        paddingHorizontal: 10,
        paddingVertical: 10,
        alignItems: 'flex-start',
    },
});

export default style;
