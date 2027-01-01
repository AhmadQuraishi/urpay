import { StyleSheet } from 'react-native';

export default (AppStylesV2) =>
    StyleSheet.create({
        container: {
            backgroundColor: AppStylesV2.background_default,
        },
        categoryContainer: {
            paddingBottom:4,

            paddingHorizontal:AppStylesV2.page_padding,
        },
        chip: {
            height: 40,
            minHeight: 40,
            borderWidth: 1,
            borderColor: AppStylesV2.border_default,
        },
        chipUnselected: {
            color: AppStylesV2.content_paragraph,
            backgroundColor: AppStylesV2.background_light,
        },
        chipSelected: {
            backgroundColor: AppStylesV2.dark,
            borderColor: AppStylesV2.dark,
        },
        resultContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 16,
            paddingVertical: 12,
        },
        listContainer: {

        },
        filterButtonContainer: {
            position: 'relative',
            marginRight: 8,
        },
        filterBadge: {
            position: 'absolute',
            top: 4,
            right: 4,
            width: 8,
            height: 8,
            borderRadius: 5,
            backgroundColor: 'red',
            zIndex: 999,
            alignItems: 'center',
            justifyContent: 'center',
        },
        filterBadgeInner: {
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: AppStylesV2.error,
        },
    });

