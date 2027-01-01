import { Dimensions, StyleSheet } from 'react-native';

export default (AppStylesV2) =>
    StyleSheet.create({
        refContainer: {
            width: Dimensions.get('screen').width,
            position: 'absolute',
            top: -450,
        },
        shareContainer: {
            backgroundColor: AppStylesV2.background_default,
            padding: AppStylesV2.page_padding,
            borderRadius: AppStylesV2.border_radius,
            gap: AppStylesV2.page_padding,
        },
        qrContainer: {
            backgroundColor: AppStylesV2.background_light,
            padding: AppStylesV2.page_padding,
            borderTopLeftRadius: AppStylesV2.border_radius,
            borderTopRightRadius: AppStylesV2.border_radius,
            alignItems: 'center',
            justifyContent: 'center',
        },
        logoContainer: {
            alignSelf: 'flex-end',
        },
        qrImage: {
            width: 120,
            height: 120,
        },
        detailsContainer: {
            gap: AppStylesV2.page_padding,
        },
        detailsRow: {
            flexDirection: 'row',
            gap: AppStylesV2.page_padding,
            justifyContent: 'space-between',
        },
        leftColumn: {
            flex: 1,
            borderColor: AppStylesV2.neutrals_200,
            borderRightWidth: 1,
            gap: 4,
        },
        rightColumn: {
            flex: 1,
            alignItems: 'flex-end',
            gap: 4,
        },
        truncatedValue: {
            minWidth: 0,
            maxWidth: 140,
        },
    });
