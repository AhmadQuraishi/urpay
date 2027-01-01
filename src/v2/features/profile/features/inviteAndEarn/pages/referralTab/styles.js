import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 24,
    },
    illustrationContainer: {
        marginBottom: 32,
    },
    title: {
        marginBottom: 8,
    },
    description: {
        marginBottom: 32,
        paddingHorizontal: 20,
    },
    shareButton: {
        width: '100%',
        marginTop: 24,
    },
});

export default styles;
