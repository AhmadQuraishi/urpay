import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const style = StyleSheet.create({
    closeIconContainer: {
        alignItems: 'flex-end',
        padding: 5,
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
        justifyContent: 'space-between'
    },
    rowSubHeaderColor: {
        color: AppStyles.base_color_5
    },
    rowHeaderColor: {
        color: AppStyles.base_color_1
    },
    amount: {
        color: AppStyles.primary_color_1,
        fontSize: Util.Functions.FontSize(10)
    },
    currency: {
        fontSize: Util.Functions.FontSize(3),
        color: AppStyles.primary_color_1,
    },
    footerSection: {
        flex:1,
        paddingBottom: 50,
        backgroundColor: AppStyles.body_bg_color_4
    },
    bottomRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderTopWidth:1,
        borderTopColor:  AppStyles.base_color_8,
        borderBottomColor: AppStyles.base_color_8,
        paddingBottom: 15,
        paddingTop: 15,
        alignItems: 'center',
        justifyContent: 'space-between'
    },
})

export default style
