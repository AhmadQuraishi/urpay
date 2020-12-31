import * as React from 'react';
import {StyleSheet, I18nManager} from 'react-native';
import i18n from '../../i18next/i18n';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const borderRadius = 15;
const _style = StyleSheet.create({
    topSectionMainContainer: {
        flexDirection: 'column',
        padding: AppStyles.page_padding,
        paddingTop: 60,
        overflow: 'hidden',
    },
    topSectionIconRow: {
        backgroundColor: 'transparent',
        flexDirection: 'row',
    },

    spaceBetweenContainers: {
        marginBottom: 10,
    },
    userName: {
        textAlign: 'left',
        color: AppStyles.base_color_10,
        paddingLeft: AppStyles.page_padding,
        marginBottom: 10,
    },
    lineSeparator: {
        width: '100%',
        height: 0.5,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    lastContainer: {
        height: '100%',
        backgroundColor: AppStyles.body_bg_color_4,
        borderTopLeftRadius: borderRadius,
        borderTopRightRadius: borderRadius,
        marginTop: -20,
        paddingTop: 20,
        paddingBottom: 50,
    },
    cardContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
    },
    pagePadding: {
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
    },

    cameraDragIcon: {
        position: 'absolute',
        transform: [{rotateZ: I18nManager.isRTL ? '180deg' : '0'}],
        right: -55,
        top: 200,
        zIndex: 10,
    },

    //===========

    amountContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
        paddingTop: 10,
        paddingBottom: 40,
    },
    amountStyle: {
        color: AppStyles.base_color_10,
    },
    balanceLabel: {
        textAlign: 'left',
        color: AppStyles.supporting_color_5,
    },
    topUpButtContainer: {
        alignItems: 'flex-end',
    },
    topUpButt: {
        paddingLeft: 15,
        paddingRight: 15,
    },
    topUpButtFont: {
        fontSize: Util.Functions.FontSize(6),
    },
    //=========== Loyalty ============
    loyaltyContainer: {
        flexDirection: 'row',
        backgroundColor: AppStyles.body_bg_color_2,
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
        color: AppStyles.base_color_10,
    },
    loyaltyPointsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    loyaltyPointsText: {
        marginLeft: 5,
        color: AppStyles.base_color_10,
    },

    //======== Savings ==============
    savingsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: 15,
        paddingBottom: 15,
    },
    savingTitle: {
        color: AppStyles.primary_color_2,
        marginBottom: 5,
    },
    savingSubTitle: {
        color: AppStyles.content_heading_color_3,
    },
    savingsIcon: {
        position: 'absolute', right: 5, bottom: 0,
    },


});

export default _style;
