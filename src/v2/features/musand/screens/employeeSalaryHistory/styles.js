import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    sectionHeader: { marginBottom: 16 },
    selectedStyle: {
        backgroundColor: AppStylesV2.background_dark,
        justifyContent: 'center',
        paddingHorizontal: 16,
        borderRadius: 24,
    },
    unselectedStyle: {
        borderColor: AppStylesV2.border_default,
        borderWidth: 1,
        backgroundColor: AppStylesV2.background_light,
        justifyContent: 'center',
        paddingHorizontal: 16,
        borderRadius: 24
    },
    itemContainer: {
        backgroundColor: AppStylesV2.background_light,
    },
    sectionHeaderColor: AppStylesV2.content_paragraph,
    sectionHeaderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16
    },
    filterContanier: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    cellView: {
        borderRadius: AppStylesV2.page_padding
    },
    scheduledSubtitlesContainer: {
        flexDirection: 'row',
        gap: 2,
        alignItems: 'center'
    },
    segmentBanner: {
        flexDirection: 'row',
        paddingHorizontal: AppStylesV2.page_padding,
        paddingBottom: 8,
    },
});

export default styles;