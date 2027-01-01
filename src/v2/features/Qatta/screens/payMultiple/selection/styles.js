import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        headerRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: AppStylesV2.page_padding,
        },
        totalContainer: {
            marginTop: AppStylesV2.page_padding * 1.5,
            padding: AppStylesV2.page_padding,
            backgroundColor: AppStylesV2.bg_color_3,
            borderRadius: 12,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        totalLabel: {
            marginRight: AppStylesV2.page_padding / 2,
        },
    });

export default styles;
