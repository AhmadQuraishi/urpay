import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';


const style = StyleSheet.create({
    closeIconContainer: {
        position: 'absolute',
        right: 10,
        top: 10,
        alignItems: 'flex-end',
        padding: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        marginTop: 20,
    },
    headerColor: {
        color: AppStyles.primary_color_2,
    },
    headerAmtStyle: {
        fontSize: Util.Functions.FontSize(8),
    },
    headerCurrencyStyle: {
        fontSize: Util.Functions.FontSize(1),
    },
    padding: {
        paddingLeft: 10,
        paddingRight: 10,
    },
    row: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: AppStyles.base_color_8,
        paddingBottom: 15,
        paddingTop: 15,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rowSubHeaderColor: {
        color: AppStyles.base_color_5,
    },
    rowHeaderColor: {
        color: AppStyles.base_color_1,
    },
    amount: {
        color: AppStyles.primary_color_1,
        fontSize: Util.Functions.FontSize(10),
    },
    currency: {
        fontSize: Util.Functions.FontSize(3),
        color: AppStyles.primary_color_1,
    },
    footerSection: {
        paddingBottom: 50,
        justifyContent: 'center',
        backgroundColor: AppStyles.body_bg_color_4,
    },
});

export default style;
