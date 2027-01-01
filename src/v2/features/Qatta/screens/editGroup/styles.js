import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    // Icon Section
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
        height: 100,
        borderRadius: 100,
        alignSelf: 'center',
        marginTop: 32,
        marginBottom: 20
    },
    editIcon: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 32,
        height: 32,
        borderRadius: 18,
        backgroundColor: AppStylesV2.primary,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: AppStylesV2.background_default,
    },

    // Icon Selection Overlay
    iconOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10000,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 150,
    },
    overlayBackdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    iconSelectionContainer: {
        paddingTop: 20,
        backgroundColor: AppStylesV2.background_default,
    },
    iconGridTitle: {
        textAlign: 'center',
        marginBottom: AppStylesV2.page_padding,
    },
    iconGridWrapper: {
        backgroundColor: AppStylesV2.background_light,
        borderRadius: 16,
        paddingBottom: AppStylesV2.page_padding,
        position: 'relative',
    },
    iconGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },

    // Avatar colors
    avatar: {
        backgroundColor: AppStylesV2.button_secondary,
        stroke: AppStylesV2.primary,
    },
    editIconFill: {
        fill: AppStylesV2.background_default,
    },
    iconGridTitleColor: {
        color: AppStylesV2.neutrals_500,
    },
    iconStrokeSelected: {
        stroke: AppStylesV2.primary,
    },
    iconStrokeUnselected: {
        stroke: AppStylesV2.neutrals_500,
    },
});

export default styles;
