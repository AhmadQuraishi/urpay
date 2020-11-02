import * as React from 'react';
import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const borderRadius = 15;
const style = StyleSheet.create({
    mainContainer: {
        position: 'absolute',
        top: 0,
        width: '100%',
        height:20,
        zIndex:10,
        // backgroundColor: AppStyles.header_bg_color_1,
    },
    userName: {
        color: AppStyles.font_white,
        fontSize: Util.Functions.FontSize(12),
        paddingLeft: AppStyles.page_padding,
        marginBottom: 10,
    },
    lineSeparator: {
        width: '100%',
        height: 0.5,
        backgroundColor: "rgba(255,255,255,0.2)"
    },
    lastContainer: {
        height: '100%',
        backgroundColor: AppStyles.bg_color_1,
        borderTopLeftRadius: borderRadius,
        borderTopRightRadius: borderRadius,
        marginTop: -20,
        paddingTop: 20,
        paddingBottom:50,
    },
    pagePadding:{
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
    },

    //===========

    amountContainer: {
        flexDirection: 'row',
        // backgroundColor: AppStyles.header_bg_color_1,
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
        paddingTop: 10,
        paddingBottom: 40,
    },
    amountStyle: {
        fontSize: Util.Functions.FontSize(20),
        fontWeight: "700"
    },
    balanceLabel: {
        fontSize: Util.Functions.FontSize(8),
        color: AppStyles.font_lighter
    },
    topUpButt: {
        width: 100,
        height: 40
    },
    topUpButtFont: {
        fontSize: Util.Functions.FontSize(10),
        fontWeight: "700"
    },
    //=========== Loyalty ============
    loyaltyContainer: {
        flexDirection: 'row',
        backgroundColor: `rgba(${Util.Functions.HexToRgb(AppStyles.body_bg_color_1)},1)`,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
        paddingTop: 20,
        paddingBottom: 35,
        borderTopLeftRadius: borderRadius,
        borderTopRightRadius: borderRadius,
    },
    loyaltyLabel: {
        fontSize: Util.Functions.FontSize(11),
        fontWeight: '600',
        color: AppStyles.font_white,
    },
    loyaltyPointsContainer: {
        flexDirection: 'row',
        alignItems:'center'
    },
    loyaltyPointsText: {
        fontSize: Util.Functions.FontSize(12),
        marginLeft: 5,
        fontWeight:"700",
        color: AppStyles.font_white
    },

    //======== Savings ==============
    savingsContainer: {
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        overflow:'hidden',
        width: '100%',
        padding: 15,
        backgroundColor: AppStyles.card_bg_color,
        borderRadius:AppStyles.card_border_radius,
        marginTop: 10
    },
    savingTitle:{
        fontSize: Util.Functions.FontSize(11.5),
        color: AppStyles.font_dark,
        fontWeight:"500",
        marginBottom: 5
    },
    savingSubTitle:{
        fontSize: Util.Functions.FontSize(8),
        color: AppStyles.font_light
    },
    savingsIcon:{
        position:'absolute', right:5,bottom:0
    }


});

export default style
