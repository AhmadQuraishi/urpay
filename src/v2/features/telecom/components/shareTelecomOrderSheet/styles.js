import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        // gap: 24
    },
    textColor: AppStylesV2.content_action,
    footerContainer: {
        marginBottom: 50,
        flexDirection: 'row',
        // paddingHorizontal: 16,
        gap: 16
    },
    header: {
        marginBottom: 24,
        marginHorizontal: AppStylesV2.page_padding
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        gap: 16,
        alignItems: 'center',
        paddingHorizontal: AppStylesV2.page_padding
    },
    shareItem: {
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        backgroundColor: AppStylesV2.button_secondary,
        flex: 1,
        height: 100,
        borderRadius: 12
    },
    iconBg: AppStylesV2.button_secondary,
});

export default styles