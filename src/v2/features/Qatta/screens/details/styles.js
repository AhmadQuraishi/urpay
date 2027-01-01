import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({


        contentContainer: {
            paddingHorizontal: AppStylesV2.page_padding,
        },
        amountContainer: {
            alignItems: 'center',
            paddingVertical: AppStylesV2.page_padding * 2,
        },
        amountHint: {
            marginBottom: 8,
        },
        sectionContainer: {
            marginTop: AppStylesV2.page_padding,
        },
        sectionTitle: {
            marginBottom: AppStylesV2.page_padding - 4,
        },


    });

export default styles;
