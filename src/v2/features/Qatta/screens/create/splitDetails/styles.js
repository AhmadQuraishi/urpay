import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        paddingTop: 24,
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: 24,
        position: 'relative',
    },
    editButton: {
        position: 'absolute',
        bottom: 0,
        right: '35%',
        backgroundColor: AppStylesV2.primary,
        borderRadius: 20,
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    nameCard: {
        marginBottom: 24,
        padding: AppStylesV2.page_padding,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    chipsContainer: {
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    errorContainer: {
        gap: 4,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: AppStylesV2.page_padding,
    },
});
export default styles;