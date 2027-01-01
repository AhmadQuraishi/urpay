import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        bottomSheetContent: {

        },

        // Tab container
        tabContainer: {
            marginVertical: 0,
            marginBottom: AppStylesV2.page_padding,
        },

        // Content container
        contentContainer: {
            height: 485,
            padding: AppStylesV2.page_padding,
            borderRadius: AppStylesV2.border_radius,
            borderWidth: 1,
            borderColor: AppStylesV2.neutrals_100,
            overflow: 'hidden',
        },
        // FlatList wrapper for swipable steps
        flatListWrapper: {
            flex: 1,
        },
        // Pre-title row (preTitle + step counter)
        stepCounterRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: AppStylesV2.page_padding,
        },

        // Title
        titleText: {
            marginBottom: AppStylesV2.page_padding,
        },

        // description
        descriptionText: {
            marginBottom: AppStylesV2.page_padding + 8,
        },

        // Image container
        imageContainer: {
            width: 142,
            height: 287,
            alignSelf: 'center',
        },

        // Pagination container
        paginationContainer: {
            marginTop: AppStylesV2.page_padding * 2,
        },

        // Footer container
        footerContainer: {
            paddingHorizontal: AppStylesV2.page_padding,
            paddingBottom: AppStylesV2.page_padding,
        },

        // Button styles
        primaryButton: {

        },

        // QR Code specific styles
        qrCodeContainer: {

        },
    });

export default styles;
