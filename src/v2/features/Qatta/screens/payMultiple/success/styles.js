import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({

        totalContainer: {
            alignItems: 'center',
            marginBottom: AppStylesV2.page_padding * 1.5,
        },
        totalLabel: {
            marginBottom: AppStylesV2.page_padding / 2,
        },
        amountLabel: {
            justifyContent: 'center',
            alignItems: 'center',
        },
    });

export default styles;
