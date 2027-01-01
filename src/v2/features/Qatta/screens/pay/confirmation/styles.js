import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({

        contentContainer: {
            paddingHorizontal: AppStylesV2.page_padding,
        },
        amountContainer: {
            alignItems: 'center',
            paddingVertical: 24,
        },
        amountHint: {
            marginBottom: 8,
        },
        sectionContainer: {
            marginTop: 16,
        },
        sectionTitle: {
            marginBottom: 12,
        },
        amountHintColor: {
            color: AppStylesV2.content_paragraph,
        },
        amountTextColor: {
            color: AppStylesV2.content_heading,
        },
    });

export default styles;
