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
        height: 20,
        zIndex: 10,
    },
    userName: {
        color: AppStyles.content_text_color_2,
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
        backgroundColor: AppStyles.body_bg_color_1,
        borderTopLeftRadius: borderRadius,
        borderTopRightRadius: borderRadius,
        marginTop: -20,
        paddingTop: 20,
        paddingBottom: 50,
    },
    cardContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap'
    },
    pagePadding: {
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
    },

    cameraDragIcon: {
        position: 'absolute',
        right: -55,
        top: 200,
        zIndex: 10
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
        color: AppStyles.content_text_color_2
    },
    balanceLabel: {
        fontSize: Util.Functions.FontSize(8),
        color: AppStyles.content_text_color_2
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
        backgroundColor: AppStyles.body_bg_color_3,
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
        color: AppStyles.content_text_color_2,
    },
    loyaltyPointsContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    loyaltyPointsText: {
        marginLeft: 5,
        fontWeight: "700",
        color: AppStyles.content_text_color_2
    },

    //======== Savings ==============
    savingsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        overflow: 'hidden',
        width: '100%',
        padding: 15,
        backgroundColor: AppStyles.card_bg_color_1,
        shadowColor: AppStyles.card_shadow_color_1,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 1,
        borderRadius: AppStyles.card_border_radius,
        marginTop: 10
    },
    savingTitle: {
        color: AppStyles.content_text_color_3,
        marginBottom: 5
    },
    savingSubTitle: {
        color: AppStyles.content_heading_color_3
    },
    savingsIcon: {
        position: 'absolute', right: 5, bottom: 0
    }


});

export default style
