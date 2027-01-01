import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        amountContainer: {
            alignItems: 'center',
            paddingVertical: AppStylesV2.page_padding * 2,
        },
        amountHint: {
            marginBottom: AppStylesV2.page_padding - 8,
            textAlign: 'center',
        },
        amountHintColor: {
            color: AppStylesV2.content_paragraph,
        },
        amountTextColor: {
            color: AppStylesV2.content_heading,
        },
        sectionTitle: {
            marginBottom: AppStylesV2.page_padding,
        },
    });

export default styles;
