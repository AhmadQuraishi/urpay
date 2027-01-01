import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    footerContainer: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 16,
        gap: 8,
        flexDirection: 'row',
    },
    primaryButton: {
       flex: 1,
    },

    secondaryButton: {
        flex: 1,
    },
});

export default styles;