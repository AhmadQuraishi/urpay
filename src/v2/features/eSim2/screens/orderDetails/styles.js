import { StyleSheet } from 'react-native';

const styles = (AppStylesV2, language) =>
    StyleSheet.create({
        contentStyle: {
            marginHorizontal: -AppStylesV2.page_padding
        },
        avatarSection: {
            justifyContent: 'center',
            gap: AppStylesV2.page_padding,
            alignItems: 'center',
            marginBottom: 24,
            paddingHorizontal: AppStylesV2.page_padding,
        },
        orderInfo: {
            gap: 4,
            alignItems: 'center',
        },
        buttonsScrollView: {
            marginBottom: 24,
        },
        buttonsContainer: {
            flexDirection: 'row',
            gap: 12,
            paddingHorizontal: AppStylesV2.page_padding,
        },
        actionButton: {
            minWidth: 100,
        },
        dataCard: {
            marginBottom: AppStylesV2.page_padding,
            marginHorizontal: AppStylesV2.page_padding,
        },
        activationCard: {
            marginBottom: AppStylesV2.page_padding,
            padding: AppStylesV2.page_padding,
            backgroundColor: AppStylesV2.background_light,
            borderRadius: AppStylesV2.border_radius,
            marginHorizontal: AppStylesV2.page_padding,
        },
        sectionTitle: {
            marginBottom: AppStylesV2.page_padding * 2,
        },
        qrContainer: {
            alignItems: 'center',
            marginBottom: AppStylesV2.page_padding * 2,
        },
        qrImage: {
            width: 120,
            height: 120,
        },
        detailRowWithCopy: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
            gap: 8,
        },
        valueWithCopyTouchable: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 2,
        },
        truncatedValue: {
            flex: 1,
            maxWidth: 162,
            direction: language === 'en' ? 'rtl' : 'ltr',
        },
        otherDetailsCard: {
            marginBottom: AppStylesV2.page_padding * 2,
            marginHorizontal: AppStylesV2.page_padding,
        },
    });

export default styles;
