import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        amountCard: {
            marginBottom: 24,
        },
        sectionHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: AppStylesV2.page_padding,
            marginTop: AppStylesV2.page_padding / 2,
        },


    });

export default styles;
