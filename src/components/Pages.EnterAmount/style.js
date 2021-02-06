import {StyleSheet, Platform} from 'react-native';
import {AppStyles} from '../../App.style';

export const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppStyles.body_bg_color_4,
    },
    textinput: {
        position: 'absolute',
        top: 0,
        left: -100,
        right: 0,
        bottom: 0,
        zIndex: -1,
        opacity: Platform.OS === 'android' ? 0 : 1,

    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        borderBottomWidth: 1,
        paddingBottom: 10,
        borderBottomColor: AppStyles.base_color_8,
    },
    infoContainer: {
        // flex: 1,
        padding: AppStyles.page_padding,
        backgroundColor: AppStyles.base_color_10,
    },

    moneySectionContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: AppStyles.page_padding,
        height: 150,
    },
    moneyContainer: {
        // paddingTop: 30,
        flex: 1,
        paddingHorizontal: 5,
    },
    moneyFieldBorder: {
        borderTopWidth: 1,
        borderTopColor: AppStyles.base_color_7,
        marginTop: 10,
    },
    butt: {
        marginTop: 20,
        width: '95%',
        alignSelf: 'center',
    },
    splitBillItemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    splitBillItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    splitBillItemCurrency: {
        position: 'absolute',
        right: 5,
        top: 5,
        zIndex: 5,
    },


});
