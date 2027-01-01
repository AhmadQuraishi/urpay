import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        selectedIconContainer: {
            alignItems: 'center',
            marginVertical: AppStylesV2.page_padding + 8,
        },
        iconsGridHeader: {
            marginVertical: AppStylesV2.page_padding,
        },
        iconsGrid: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: AppStylesV2.background_light,
            paddingVertical: AppStylesV2.page_padding + 8,
            borderRadius: AppStylesV2.border_radius,
        },
        iconItemUnselected: {
            // opacity: 0.8,
        },


    });

export default styles;
