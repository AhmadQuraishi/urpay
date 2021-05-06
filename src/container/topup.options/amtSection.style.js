import {StyleSheet} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {},
    inputFieldContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        borderBottomWidth: 1,
        borderBottomColor: AppStyles.base_color_6,
        paddingHorizontal: 40,
    },
    focusedInput: {
        borderBottomColor: AppStyles.primary_color_3,
    },
    inputField: {
        borderWidth: 0,
        shadowOpacity: 0,
        borderBottomWidth: 0,
        backgroundColor: 'transparent',
        color: AppStyles.base_color_1,
        fontSize: Util.Functions.FontSize(15),
        elevation:0
    },
    currencyLabel: {
        marginBottom: 12,
    },
    limitText: {
        marginVertical: 10,
    },

});

export default style;
