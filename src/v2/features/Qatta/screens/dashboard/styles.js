import { StyleSheet } from 'react-native';


const styles = (AppStylesV2) => StyleSheet.create({
    iconContainer: {
        backgroundColor: AppStylesV2.button_tertiary,
        borderRadius: 100,
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconColor: AppStylesV2.content_action,
    headerViewContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerViewButtons: {
        flexDirection: 'row',
        gap: 8,
    },
});

export default styles;
