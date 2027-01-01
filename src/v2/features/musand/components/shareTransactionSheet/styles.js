import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        paddingHorizontal: AppStylesV2.page_padding,
        paddingTop: AppStylesV2.page_padding,
    },
    textColor: AppStylesV2.content_action,
    footerButton: {
        marginBottom: AppStylesV2.spacing_m,
    },
    header: {
        flex: 1,
        marginBottom: 16,
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: AppStylesV2.spacing_l,
    },
    shareItem: {
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        backgroundColor: AppStylesV2.button_secondary,
        width: 100,
        height: 100,
        borderRadius: 12
    },
    iconBg: AppStylesV2.button_secondary,
});

export default styles