import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    cardContainer: {
        marginBottom: 24,
        paddingHorizontal: 0
    },
    labelColor: AppStylesV2.content_paragraph,
    amountContainer: {
        flexDirection: 'column-reverse'
    }
});

export default styles;