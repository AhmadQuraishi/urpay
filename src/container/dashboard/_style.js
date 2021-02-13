import * as React from 'react';
import {StyleSheet, I18nManager, Platform} from 'react-native';
import i18n from '../../i18next/i18n';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const borderRadius = 15;
const bubbleSize = 20;
const _style = StyleSheet.create({
    topSectionMainContainer: {
        flexDirection: 'column',

        padding: AppStyles.page_padding,
        paddingTop: Platform.OS === 'android' ? 20 : 40,
        overflow: 'hidden',
    },
    topSectionIconRow: {
        backgroundColor: 'transparent',
        flexDirection: 'row',
    },
    topSectionButt: {
        height: 35,
        borderColor: `rgba(255, 255, 255, 0.3)`,
        maxWidth: 120,
        marginRight: 5,
    },
    topSectionComponentPressIcon: {
        marginBottom: -20,
        alignSelf: 'center',
        backgroundColor: '#fff',
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        shadowOffset: {width: 1, height: 1},
        shadowOpacity: 0.2,
        shadowColor: AppStyles.base_color_1,
        elevation: 5,
    },

    headers: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: AppStyles.page_padding,
    },

    marketPlaceContainer: {
        backgroundColor: AppStyles.base_color_10,
        paddingTop: AppStyles.page_padding + 10,
        paddingBottom: AppStyles.page_padding,
        paddingHorizontal: 0,
        borderRadius: 0,
        marginBottom: 10,

    },
    marketPlaceInsideContainer: {},
    marketPlaceItem: {
        width: 90,
        paddingHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    marketPlaceItemBorder: {
        height: 40,
        width: 1,
        backgroundColor: AppStyles.base_color_8,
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

    notificationAlert: {
        backgroundColor: AppStyles.body_bg_color_4,
        paddingVertical: 20,
        paddingHorizontal: 10,
        marginHorizontal: AppStyles.page_padding,
        borderRadius: AppStyles.card_border_radius,
        marginBottom: 20,
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    notificationAlertButtons: {
        width: '35%',
        height: 40,
        marginTop: 20,
        marginRight: 10,
    },
    dangerColor: {
        borderColor: AppStyles.secondary_color_3,
        color: AppStyles.secondary_color_3,
    },
    bubbleContainer: {
        position: 'absolute',
        top: 0,
        right: -5,
        minWidth: bubbleSize,
        minHeight: bubbleSize,
        borderRadius: bubbleSize / 2,
        backgroundColor: AppStyles.secondary_color_3,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bubbleValue: {
        color: AppStyles.base_color_10,
    },


});

export default _style;
