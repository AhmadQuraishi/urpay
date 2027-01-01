import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    sectionHeader: { paddingBottom: 16 },
    selectedStyle: {
        backgroundColor: AppStylesV2.background_dark,
        justifyContent: 'center',
        paddingHorizontal: 16,
        borderRadius: 24,
    },
    selectedTextColor: AppStylesV2.button_inverted,
    unselectedStyle: {
        borderColor: AppStylesV2.border_default,
        borderWidth: 1,
        backgroundColor: AppStylesV2.background_light,
        justifyContent: 'center',
        paddingHorizontal: 16,
        borderRadius: 24
    },
    unSelectedTextColor: AppStylesV2.content_paragraph,
    itemContainer: {
        backgroundColor: AppStylesV2.background_light,
    },
    sectionHeaderColor: AppStylesV2.neutrals_500,
    checkBoxCell: {
        marginHorizontal: 16,
        marginTop: 24,
        height: 56,
    }
});

export default styles;