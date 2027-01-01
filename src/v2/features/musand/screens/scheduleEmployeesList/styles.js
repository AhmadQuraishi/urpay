import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    sectionHeader: { padding: 16 },
    itemContainer: {
        backgroundColor: AppStylesV2.background_light,
        paddingHorizontal: 16
    },
    checkBoxCell: {
        marginVertical: 16,
        marginTop: 24,
        height: 56,
    },
    sectionHeaderColor: AppStylesV2.neutrals_500
});

export default styles;